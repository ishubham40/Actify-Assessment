// src/components/form.jsx
import React from "react";
import { useForm } from "react-hook-form";
import "./dataTables.css"; // ✅ import responsive styles

const AddRecordForm = ({ onAddRecord }) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = (formData) => {
    const newRecord = {
      name: formData.name,
      email: formData.email,
      age: parseInt(formData.age),
      city: formData.city,
    };
    onAddRecord(newRecord);
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="add-record-form">
      <div>
        <input
          placeholder="Name"
          {...register("name", { required: "Name is required" })}
        />
        {errors.name && <p className="error">{errors.name.message}</p>}
      </div>

      <div>
        <input
          placeholder="Email"
          {...register("email", {
            required: "Email is required",
            pattern: {
              value: /^\S+@\S+$/i,
              message: "Invalid email format",
            },
          })}
        />
        {errors.email && <p className="error">{errors.email.message}</p>}
      </div>

      <div>
        <input
          placeholder="Age"
          type="number"
          {...register("age", {
            required: "Age is required",
            min: { value: 18, message: "Minimum age is 18" },
          })}
        />
        {errors.age && <p className="error">{errors.age.message}</p>}
      </div>

      <div>
        <input
          placeholder="City"
          {...register("city", { required: "City is required" })}
        />
        {errors.city && <p className="error">{errors.city.message}</p>}
      </div>

      <div>
        <button type="submit" className="submit-new-record">
          Add Record
        </button>
      </div>
    </form>
  );
};

export default AddRecordForm;
