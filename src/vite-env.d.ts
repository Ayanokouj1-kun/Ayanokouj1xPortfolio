/// <reference types="vite/client" />

declare module "*.ino" {
    const content: string;
    export default content;
}

declare module "*.pdf" {
    const content: string;
    export default content;
}
