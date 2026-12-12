/** A catalogue category as the app uses it. Database ids are numeric; the app keeps them as strings for route params. */
export type Category = {
  id: string;
  name: string;
  image: string;
};
