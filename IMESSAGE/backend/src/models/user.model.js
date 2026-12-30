import mongose from "mongoose";

const userSchema = new mongose.Schema(
  {
    clerkId: {
      type: String,
      required: true,
      unique: true
    },
    email: {
      type: String,
      required: true,
      unique: true
      },
    fullName: {
      type: String,
      required: true,    
    },
    profilePic: {
      type: String,
      default: ""
    }
},
{
    timestamps: true // CreateAt, UpdatedAt
},
);

// is Member Since 2026 CreateDate
// CreateAt, UpdatedAt are automatically added by timestamps: true
// Create a model based on the schema
const Users = mongoose.model("Users", userSchema);

export default Users;