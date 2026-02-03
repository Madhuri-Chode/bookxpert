import { useForm } from "react-hook-form";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  NativeSelect,
  NativeSelectOption,
} from "@/components/ui/native-select";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

const STATES_US = [
  "Alabama",
  "Alaska",
  "Arizona",
  "Arkansas",
  "California",
  "Colorado",
  "Connecticut",
  "Delaware",
  "Florida",
  "Georgia",
  "Hawaii",
  "Idaho",
  "Illinois",
  "Indiana",
  "Iowa",
  "Tennessee",
  "Pennsylvania",
  "Mississippi",
  "Rhode Island",
  "Mississippi",
];
export default function Addemployeev3({
  setDialogOpen,
  setEmployees,
  employees,
}) {
  const {
    register,

    formState: { errors },
    handleSubmit,
  } = useForm();
  function handleAddEmployee(data) {
    console.log(data);
    setEmployees(() => {
      return [
        ...employees,
        {
          firstName: data.firstName,
          gender: data.gender,
          id: employees[employees.length - 1].id + 1,
          birthDate: data.birthDate,
          role: "admin",
          address: { state: data.state },
          image: URL.createObjectURL(data.image[0]),
        },
      ];
    });
    setDialogOpen(false);
  }
  console.log(errors);
  return (
    <>
      <Field>
        <FieldLabel htmlFor="fullname">FullName</FieldLabel>
        <Input
          {...register("firstName", {
            required: "Fullname is required",
            min: 2,
          })}
          placeholder="enter the fullname"
          id="fullname"
          type="text"
        ></Input>
        <Label className="text-red-400">
          {errors.firstName ? errors.firstName.message : ""}
        </Label>
      </Field>
      <Field>
        <FieldLabel htmlFor="gender">Gender</FieldLabel>
        <NativeSelect
          {...register("gender", {
            required: "gender is required",
          })}
        >
          <NativeSelectOption value="female">Female</NativeSelectOption>
          <NativeSelectOption value="male">Male</NativeSelectOption>
          <NativeSelectOption value="others">Others</NativeSelectOption>
        </NativeSelect>
      </Field>
      <Field>
        <FieldLabel htmlFor="state">State</FieldLabel>
        <NativeSelect
          {...register("state", {
            required: "state is required",
          })}
          id="state"
        >
          {STATES_US.map((state) => {
            return (
              <NativeSelectOption value={state}>{state}</NativeSelectOption>
            );
          })}
        </NativeSelect>
      </Field>

      <Field>
        <FieldLabel htmlFor="birthdate">Date of Birth</FieldLabel>
        <Input
          {...register("birthDate", {
            required: "DOB is required",
          })}
          placeholder="select birthdate"
          id="birthdate"
          type="Date"
        ></Input>
        <Label className="text-red-400">
          {" "}
          {errors.birthDate ? errors.birthDate.message : ""}
        </Label>
      </Field>
      <Field>
        <FieldLabel htmlFor="file">Upload image</FieldLabel>
        <Input
          {...register("image", {
            required: "profile image is required",
          })}
          id="file"
          accept="image/png, image/png"
          type="file"
        ></Input>
        <Label className="text-red-400">
          {" "}
          {errors.image ? errors.image.message : ""}
        </Label>
        <Button onClick={handleSubmit(handleAddEmployee)} type="submit">
          Save
        </Button>
      </Field>
    </>
  );
}
