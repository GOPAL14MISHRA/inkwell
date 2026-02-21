import conf from "../conf/conf";
import { Client, ID, Databases, Storage, Query } from "appwrite";
import { Permission, Role } from "appwrite";

export class Service {
    client = new Client();
    database;
    bucket;
    constructor() {
        this.client
            .setEndpoint(conf.appwriteUrl)
            .setProject(conf.appwriteProjectId)
        this.database = new Databases(this.client)
        this.bucket = new Storage(this.client)
    }
    async createPost({ title, slug, featuredImage, content, status, userId, authorName }) {
        try {
            return await this.database.createDocument(
                conf.appwriteDatabaseId,
                conf.appwriteCollectionId,
                slug,
                {
                    title,
                    slug,
                    content,
                    featuredImage,
                    status,
                    userId,
                    authorName,
                }
            )
        } catch (error) {
            console.log("appwrite service::createPost::error", error);
        }
    }
    async updatePost(slug, { title, content, featuredImage, status }) {
        try {
            return await this.database.updateDocument(
                conf.appwriteDatabaseId,
                conf.appwriteCollectionId,
                slug,
                {
                    title,
                    content,
                    featuredImage,
                    status,
                }
            )
        } catch (error) {
            console.log("appwrite service::updatePost::error", error);
        }
    }
    async deletePost(slug) {
        try {
            await this.database.deleteDocument(
                conf.appwriteDatabaseId,
                conf.appwriteCollectionId,
                slug
            )
            return true
        } catch (error) {
            console.log("appwrite service::deletePost::error", error);
            return false
        }
    }
    async getPost(slug) {
        try {
            return this.database.getDocument(
                conf.appwriteDatabaseId,
                conf.appwriteCollectionId,
                slug
            )
        } catch (error) {
            console.log("appwrite service::getPost::error", error);
            return false
        }
    }
    async getPosts(queries = []) {
        try {
            return await this.database.listDocuments(
                conf.appwriteDatabaseId,
                conf.appwriteCollectionId,
                queries,
            )
        } catch (error) {
            console.log("appwrite service::getPosts::error", error);
            return false
        }
    }
    async uploadFile(file) {
        try {
            return await this.bucket.createFile(
                conf.appwriteBucketId,
                ID.unique(),
                file, [
                Permission.read(Role.any()),
                Permission.update(Role.users()),
                Permission.delete(Role.users()),
            ]
            )
        } catch (error) {
            console.log("appwrite service::uploadFile::error", error);
            return false
        }
    }
    async deleteFile(FileId) {
        try {
            await this.bucket.deleteFile(
                conf.appwriteBucketId,
                FileId
            )
            return true
        } catch (error) {
            console.log("appwrite service::deleteFile::error", error);
            return false
        }
    }
    getFileView(fileId) {
        if (!fileId) return "";
        return this.bucket.getFileView(
            conf.appwriteBucketId,
            fileId,
          
        ).toString()
    }
    
}

const service = new Service()
export default service