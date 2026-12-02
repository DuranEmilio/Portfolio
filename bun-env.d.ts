// Asset imports resolve to the bundled file's URL
declare module "*.png" {
  const path: string;
  export default path;
}

declare module "*.webp" {
  const path: string;
  export default path;
}

declare module "*.css" {}
