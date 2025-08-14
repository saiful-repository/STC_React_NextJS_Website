export interface BlogDetailsOtherBlog {
  title: string;
  image: string;
  publishedDate: string;
  readingTime: string;
  readNowText: string;
  readNowLink: string;
}

export interface BlogDetailsOtherBlogs {
  heading: string;
  data: BlogDetailsOtherBlog[];
}

export interface BlogDetailsApiResponse {
  title: string;
  description: string;
  image: string;
  publishedDate: string;
  readingTime: string;
  otherBlog: BlogDetailsOtherBlogs;
} 