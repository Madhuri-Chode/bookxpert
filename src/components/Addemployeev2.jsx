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
export default function Addemployeev2({
  employee,
  employees,
  setEmployees,
  setOpenCollapsible,
}) {
  function formatDate(inputDate) {
    const arr = inputDate.split("-");
    const newArr = arr.map((el, index) => {
      if (index == 0) {
        return el;
      }
      return el.padStart(2, "0");
    });
    let date = newArr.join("-");

    return date;
  }
  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Edit Employee Details</CardTitle>
          <CardDescription>
            Please edit whichever fields you would like to edit
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-2">
          <Field>
            <FieldLabel htmlFor="fullname">FullName</FieldLabel>
            <Input
              onChange={(e) => {
                setEmployees(() => {
                  return employees.map((currentEmp) =>
                    currentEmp.id === employee.id
                      ? { ...currentEmp, firstName: e.target.value }
                      : currentEmp,
                  );
                });
              }}
              value={employee.firstName}
              placeholder="enter the fullname"
              id="fullname"
              type="text"
            ></Input>
          </Field>
          <Field>
            <FieldLabel htmlFor="gender">Gender</FieldLabel>
            <RadioGroup
              id="gender"
              onValueChange={(value) => {
                setEmployees(() => {
                  return employees.map((currentEmp) =>
                    currentEmp.id === employee.id
                      ? { ...currentEmp, gender: value }
                      : currentEmp,
                  );
                });
              }}
              defaultValue={employee.gender}
            >
              <div className="flex items-center gap-3">
                <RadioGroupItem id="female" value="female" />
                <Label htmlFor="female">Female</Label>
              </div>
              <div className="flex items-center gap-3">
                <RadioGroupItem id="male" value="male" />
                <Label htmlFor="male">Male</Label>
              </div>
              <div className="flex items-center gap-3">
                <RadioGroupItem id="others" value="others" />
                <Label htmlFor="others">Others</Label>
              </div>
            </RadioGroup>
          </Field>
          <Field>
            <FieldLabel htmlFor="state">State</FieldLabel>
            <NativeSelect
              id="state"
              onChange={(e) => {
                setEmployees(() => {
                  return employees.map((currentEmp) =>
                    currentEmp.id === employee.id
                      ? {
                          ...currentEmp,
                          address: {
                            ...currentEmp.address,
                            state: e.target.value,
                          },
                        }
                      : currentEmp,
                  );
                });
              }}
              value={employee.address.state}
            >
              {STATES_US.map((state) => {
                return (
                  <NativeSelectOption value={state}>{state}</NativeSelectOption>
                );
              })}
            </NativeSelect>
          </Field>
          <Field>
            <FieldLabel htmlFor="status">Status</FieldLabel>
            <NativeSelect
              id="status"
              defaultValue={employee.role === "admin" ? "active" : "inactive"}
              onChange={(e) => {
                setEmployees(() => {
                  return employees.map((currentEmp) =>
                    currentEmp.id === employee.id
                      ? {
                          ...currentEmp,
                          role:
                            e.target.value == "active" ? "admin" : "moderator",
                        }
                      : currentEmp,
                  );
                });
              }}
            >
              <NativeSelectOption value="active">Active</NativeSelectOption>
              <NativeSelectOption value="inactive">Inactive</NativeSelectOption>
            </NativeSelect>
          </Field>

          <Field>
            <FieldLabel htmlFor="birthdate">Date of Birth</FieldLabel>
            <Input
              onChange={(e) => {
                setEmployees(() => {
                  return employees.map((currentEmp) =>
                    currentEmp.id === employee.id
                      ? {
                          ...currentEmp,
                          birthDate: e.target.value,
                        }
                      : currentEmp,
                  );
                });
              }}
              value={formatDate(employee.birthDate)}
              placeholder="select birthdate"
              id="birthdate"
              type="Date"
            ></Input>
          </Field>
        </CardContent>
        <CardFooter>
          <Button onClick={() => setOpenCollapsible(null)} type="submit">
            Done
          </Button>
        </CardFooter>
      </Card>
    </>
  );
}
