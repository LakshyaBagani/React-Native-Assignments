/** A catalogue product as the app uses it. Ids are strings for routes and keys; price stays a number for display and maths. */
export type Product = {
  id: string;
  name: string;
  image: string;
  category_id: string;
  quantity: string;
  price: number;
};
