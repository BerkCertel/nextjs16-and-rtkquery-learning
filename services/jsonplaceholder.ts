import { BaseApiUrl } from "@/store/baseapi";
import { Post } from "@/store/types";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const jsonplaceholderApi = createApi({
  reducerPath: "jsonplaceholder",
  baseQuery: fetchBaseQuery({ baseUrl: BaseApiUrl }),
  tagTypes: ["Post"],
  endpoints: (builder) => ({
    getPosts: builder.query<Post[], number | void>({
      query: (page = 1) => `/posts?_limit=10&_page=${page}`,
      providesTags: (result) =>
        result
          ? [
              { type: "Post" as const, id: "LIST" },
              ...result.map((post) => ({
                type: "Post" as const,
                id: post.id,
              })),
            ]
          : [{ type: "Post" as const, id: "LIST" }],
    }),

    getPostById: builder.query<Post, number>({
      query: (id) => `/posts/${id}`,
      providesTags: (result, error, id) => [{ type: "Post", id }],
    }),

    createPost: builder.mutation<Post, Partial<Post>>({
      query: (newPost) => ({
        url: "/posts",
        method: "POST",
        body: newPost,
      }),
      invalidatesTags: [{ type: "Post", id: "LIST" }],
    }),

    updatePost: builder.mutation<Post, Partial<Post> & Pick<Post, "id">>({
      query: ({ id, ...patch }) => ({
        url: `/posts/${id}`,
        method: "PUT", // jsonplaceholder için PUT/PUT fark etmez
        body: patch,
      }),
      invalidatesTags: (result, error, { id }) => [{ type: "Post", id }],
    }),

    deletePost: builder.mutation<{ success: boolean; id: number }, number>({
      query: (id) => ({
        url: `/posts/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: (result, error, id) => [
        { type: "Post", id },
        { type: "Post", id: "LIST" },
      ],
    }),
  }),
});

export const {
  useGetPostsQuery,
  useGetPostByIdQuery,
  useCreatePostMutation,
  useUpdatePostMutation,
  useDeletePostMutation,
} = jsonplaceholderApi;
