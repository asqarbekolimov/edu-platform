import { IBlog } from "@/types";
import request, { gql } from "graphql-request";
import { cache } from "react";

const graphqlAPI = process.env.NEXT_PUBLIC_GRAPHCMS_ENDPOINT!;

export const getBlogs = async () => {
  const query = gql`
    query MyQuery {
      blogs(where: { archive: false }) {
        title
        createdAt
        author {
          name
          id
          avatar {
            url
          }
        }
        category {
          name
          slug
        }
        description
        tag {
          name
          slug
        }
        image {
          url
        }
        content {
          html
        }
        slug
      }
    }
  `;

  try {
    const { blogs } = await request<{ blogs: IBlog[] }>(graphqlAPI, query);
    return blogs;
  } catch (error) {
    console.error("GraphQL request error:", error);
    throw error; // Rethrow the error to propagate it further if needed
  }
};

export const getDetailBlog = cache(async (slug: string) => {
  const query = gql`
    query MyQuery($slug: String!) {
      blog(where: { slug: $slug }) {
        id
        title
        author {
          name
          bio
          id
          avatar {
            url
          }
        }
        content {
          html
        }
        createdAt
        image {
          url
        }
        slug
        tag {
          name
          slug
        }
        category {
          name
          slug
        }
      }
    }
  `;
  const { blog } = await request<{ blog: IBlog }>(graphqlAPI, query, { slug });
  return blog;
});
