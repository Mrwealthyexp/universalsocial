export type CreatePostInput = {
  content: string;
  platform: string;
};

export function createPost(input: CreatePostInput) {
  return {
    id: "draft-post",
    status: "draft",
    ...input,
  };
}
