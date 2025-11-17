"use client";

import {
  useGetPostsQuery,
  useCreatePostMutation,
  useUpdatePostMutation,
  useDeletePostMutation,
} from "@/services/jsonplaceholder";
import { useState } from "react";

export default function Home() {
  const [page, setPage] = useState(1);

  // Listeyi çek
  const {
    data: posts,
    isLoading: isPostsLoading,
    isError: isPostsError,
    error: postsError,
    refetch,
  } = useGetPostsQuery(page);

  // Mutations
  const [createPost, { isLoading: isCreating }] = useCreatePostMutation();
  const [updatePost, { isLoading: isUpdating }] = useUpdatePostMutation();
  const [deletePost, { isLoading: isDeleting }] = useDeletePostMutation();

  // Yeni post form submit
  const handleCreate = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = e.currentTarget;
    const formData = new FormData(form);

    const newPost = {
      userId: 1,
      title: formData.get("title") as string,
      body: formData.get("body") as string,
    };

    try {
      await createPost(newPost).unwrap();
      form.reset();
      console.log("yeni post oluştu");
      // Liste otomatik refetch oluyor çünkü invalidatesTags LIST; refetch() şart değil
    } catch (err) {
      console.error("Create failed:", err);
    }
  };

  // Post sil
  const handleDelete = async (id: number) => {
    if (!confirm(`Post ${id} silinsin mi?`)) return;
    try {
      await deletePost(id).unwrap();
      console.log(`Post ${id} silindi`);
      // invalidatesTags sayesinde ilgili post & liste refetch
    } catch (err) {
      console.error("Delete failed:", err);
    }
  };

  // Örnek: hızlı update (sadece title’ı değiştir)
  const handleQuickUpdate = async (id: number, title: string) => {
    const newTitle = prompt("Yeni title:", title);
    if (!newTitle || newTitle === title) return;

    try {
      await updatePost({ id, title: newTitle }).unwrap();
      // invalidatesTags Post/id, getPostById & getPosts'ta o item otomatik güncellenir
    } catch (err) {
      console.error("Update failed:", err);
    }
  };

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center py-10">
      <section className="w-full max-w-2xl mb-8">
        <h1 className="text-2xl font-bold mb-4">Posts</h1>

        {/* Create form */}
        <form
          onSubmit={handleCreate}
          className="bg-slate-900 border border-slate-800 rounded-lg p-4 mb-6 space-y-3"
        >
          <h2 className="text-lg font-semibold mb-2">Yeni Post Oluştur</h2>
          <input
            type="text"
            name="title"
            placeholder="Title"
            className="w-full rounded-md bg-slate-800 border border-slate-700 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            required
          />
          <textarea
            name="body"
            placeholder="Body"
            className="w-full rounded-md bg-slate-800 border border-slate-700 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            rows={3}
            required
          />
          <button
            type="submit"
            disabled={isCreating}
            className="inline-flex items-center px-4 py-2 rounded-md bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-sm font-medium transition"
          >
            {isCreating ? "Creating..." : "Create Post"}
          </button>
        </form>

        {/* Posts list */}
        <div className="bg-slate-900 border border-slate-800 rounded-lg p-4">
          {isPostsLoading && <p>Yükleniyor...</p>}
          {isPostsError && (
            <p className="text-red-400">
              Liste alınırken hata oluştu: {JSON.stringify(postsError)}
            </p>
          )}

          {!isPostsLoading && posts && (
            <ul className="space-y-3">
              {posts.map((post) => (
                <li
                  key={post.id}
                  className="flex flex-col gap-1 border-b border-slate-800 pb-3 last:border-b-0"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold">
                      {post.id}. {post.title}
                    </h3>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleQuickUpdate(post.id, post.title)}
                        disabled={isUpdating}
                        className="text-xs px-2 py-1 rounded bg-blue-600 hover:bg-blue-500 disabled:opacity-50"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(post.id)}
                        disabled={isDeleting}
                        className="text-xs px-2 py-1 rounded bg-red-600 hover:bg-red-500 disabled:opacity-50"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                  <p className="text-sm text-slate-300">{post.body}</p>
                </li>
              ))}
            </ul>
          )}

          {/* Pagination örneği */}
          <div className="mt-4 flex items-center justify-between">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="text-xs px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 disabled:opacity-40"
            >
              Önceki
            </button>
            <span className="text-xs text-slate-400">Sayfa: {page}</span>
            <button
              onClick={() => setPage((p) => p + 1)}
              className="text-xs px-2 py-1 rounded bg-slate-800 hover:bg-slate-700"
            >
              Sonraki
            </button>
          </div>
        </div>

        {/* Manuel refetch butonu örneği */}
        <button
          onClick={() => refetch()}
          className="mt-4 text-xs px-3 py-1 rounded bg-slate-800 hover:bg-slate-700"
        >
          Listeyi Yeniden Yükle
        </button>
      </section>
    </main>
  );
}
