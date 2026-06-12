import React from "react";
import { useRef, useState, useReducer } from "react";
import { useForm } from "react-hook-form";

function Form() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  // const handleSubmit = (e) => {
  //   e.preventDefault(); //stops saving input in the links
  //   console.log(FormData, "Form Submitted");
  // };
  const onSubmit = (data) => console.log(data);
  return (
    <div>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-50 bg-blue-500 rounded p-2 flex flex-col gap-2"
      >
        <label htmlFor="name" className="text-center">
          name
        </label>
        <input
          type="text"
          className="bg-white"
          {...register("name", {
            required: "this field is required",
            minLength: { value: 2, message: "name is too short" },
            maxLength: { value: 10, message: "Name too big" },
          })}
        />
        {errors.name && (
          <span className="text-red-500 text-[12px] bg-yellow-500 rounded text-center">
            {errors.name.message}
          </span>
        )}

        <label htmlFor="email" className="text-center">
          email
        </label>
        <input
          type="email"
          className="bg-white"
          {...register("email", {
            required: "this field is required",
            pattern: {
              value: /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/,
              message: "email is not valid",
            },
          })}
        />
        {errors.email && (
          <span className="text-red-500 text-[12px] bg-yellow-500 rounded text-center">
            {errors.email.message}
          </span>
        )}

        <label htmlFor="password" className="text-center">
          password
        </label>
        <input
          type="password"
          className="bg-white"
          {...register("password", { required: true })}
        />
        {errors.password && (
          <span className="text-red-500 text-[12px] bg-yellow-500 rounded text-center">
            This field is required
          </span>
        )}

        <label htmlFor="tel" className="text-center">
          Phone Number
        </label>
        <input
          type="tel"
          className="bg-white"
          {...register("tel", {
            required: "this field is required",
            pattern: {
              value: /^[0-9]{10}$/,
              message: "Invalid phone number",
            },
          })}
        />
        {errors.tel && (
          <span className="text-red-500 text-[12px] bg-yellow-500 rounded text-center">
            {errors.tel.message}
          </span>
        )}
        <input
          type="submit"
          style={{ backgroundColor: "yellow" }}
          className="bg-amber-400 mt-4"
        />
      </form>
    </div>
  );
}

export default Form;
