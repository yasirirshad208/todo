export interface TaskType {
  _id: string;               // MongoDB ObjectId
  title: string;             // Task title
  description: string;       // Task description
  status: "pending" | "in-progress" | "completed"; // Task status
  dueDate?: string;          // Optional due date in ISO string
  image?: string | null;     // Optional image URL
  createdBy?: string;        // User ID of creator (optional)
  createdAt?: string;        // Optional timestamp from MongoDB
  updatedAt?: string;        // Optional timestamp from MongoDB
}
