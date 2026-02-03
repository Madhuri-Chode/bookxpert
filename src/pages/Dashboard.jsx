import React, { useEffect, useState } from "react";

import { useLocation } from "react-router-dom";

import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Collapsible, CollapsibleContent } from "@/components/ui/collapsible";
import Addemployeev2 from "@/components/Addemployeev2";
import { Input } from "@/components/ui/input";
import { Field } from "@/components/ui/field";
import { Button } from "@/components/ui/button";
import Addemployeev3 from "@/components/Addemployeev3";
import { Spinner } from "@/components/ui/spinner";
import { useRef } from "react";
import {
  NativeSelect,
  NativeSelectOption,
} from "@/components/ui/native-select";
import { Label } from "@radix-ui/react-label";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
export default function Dashboard() {
  const [openCollapsible, setOpenCollapsible] = useState(null);
  const { state } = useLocation();
  const [employees, setEmployees] = useState([]);
  const [searchedEmp, setSearchedEmp] = useState([]);
  const [DialogOpen, setDialogOpen] = useState(false);
  const [filters, setFilters] = useState([]);
  function sortGender() {
    if (filters.length == 0) {
      return;
    }
    const genderPriority = {
      female: 1,
      male: 2,
    };

    const rolePriority = {
      admin: 1,
      moderator: 2,
    };
    const tempEmp = [...employees];

    if (filters.length == 1) {
      if (filters[0] == "Gender") {
        setSearchedEmp(() => {
          return tempEmp.sort(
            (a, b) =>
              genderPriority[a.gender.toLowerCase()] -
              genderPriority[b.gender.toLowerCase()],
          );
        });
      } else {
        setSearchedEmp(() => {
          return tempEmp.sort(
            (a, b) =>
              rolePriority[a.role.toLowerCase()] -
              rolePriority[b.role.toLowerCase()],
          );
        });
      }
    } else {
      console.log("both");
      tempEmp.sort((a, b) => {
        const genderDiff =
          genderPriority[a.gender.toLowerCase()] -
          genderPriority[b.gender.toLowerCase()];

        if (genderDiff !== 0) return genderDiff;
        return (
          rolePriority[a.role.toLowerCase()] -
          rolePriority[b.role.toLowerCase()]
        );
      });
    }
  }
  const search = useRef(null);
  function clearFilters() {
    search.current.value = "";
    setFilters([]);
    setSearchedEmp([]);
  }
  useEffect(() => {
    async function fetchEmployees() {
      const result = await fetch("https://dummyjson.com/users?limit=8");
      const users = await result.json();

      setEmployees(users.users);
    }

    fetchEmployees();
  }, []);

  if (!state?.username) {
    return (
      <h1 className="font-bold text-4xl w-full h-full flex justify-center items-center">
        401 Unauthorized🥷🏼
      </h1>
    );
  }

  return (
    <>
      {employees.length == 0 ? (
        <div className="w-full h-screen flex flex-row justify-center items-center">
          <div className="flex flex-col items-center gap-4">
            <Button disabled size="sm">
              <Spinner data-icon="inline-start" />
              Loading...
            </Button>
          </div>
        </div>
      ) : (
        <div className="  flex flex-col gap-20">
          <div className="flex flex-row justify-between">
            <h1 className="text-2xl font-semibold">
              Your Employes at BookXpert 🧑‍🚀
            </h1>
            <Dialog open={DialogOpen} onOpenChange={setDialogOpen}>
              <DialogTrigger>
                <Button className="w-30">Add Employee</Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Add New Employee</DialogTitle>
                </DialogHeader>
                <Addemployeev3
                  employees={employees}
                  setEmployees={setEmployees}
                  setDialogOpen={setDialogOpen}
                />
              </DialogContent>
            </Dialog>
          </div>
          <div className="w-250 mx-auto my-0">
            <div className="flex flex-row w-full justify-between gap-2">
              <Field>
                <Input
                  ref={search}
                  onChange={(e) => {
                    setSearchedEmp(() => {
                      const newEmp = employees.filter((current) =>
                        current.firstName.includes(e.target.value),
                      );
                      return newEmp;
                    });
                  }}
                  type="search"
                  placeholder="search the users"
                ></Input>
              </Field>
              <NativeSelect
                onChange={(e) => {
                  if (e.target.value == "null") {
                    return;
                  }
                  if (filters.includes(e.target.value)) {
                    return;
                  }

                  setFilters((filters) => [...filters, e.target.value]);
                }}
                className="w-45"
              >
                <NativeSelectOption value="null">
                  Chooose Filter
                </NativeSelectOption>
                <NativeSelectOption value="Gender">Gender</NativeSelectOption>
                <NativeSelectOption value="status">Status</NativeSelectOption>
              </NativeSelect>
              <Button onClick={() => sortGender()}>Apply Filters</Button>
              <Button onClick={() => clearFilters()} type="submit">
                Reset Filters
              </Button>
            </div>
            <div className="flex flex-row gap-3">
              {filters.length > 0 &&
                filters.map((currentFilter) => {
                  return <Label>✅{currentFilter}</Label>;
                })}
            </div>
            <Table>
              <TableCaption>Employees Data @BookXpert ©️</TableCaption>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Profile</TableHead>
                  <TableHead>Fullname</TableHead>
                  <TableHead className="flex flex-row justify-center items-center">
                    Gender
                  </TableHead>
                  <TableHead>BirthDate</TableHead>
                  <TableHead>state</TableHead>
                  <TableHead>status</TableHead>
                  <TableHead>Edit</TableHead>
                  <TableHead>Delete</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {(searchedEmp.length == 0 ? employees : searchedEmp).map(
                  (employee) => (
                    <React.Fragment key={employee.id}>
                      <TableRow key={employee.id}>
                        <TableCell>{employee.id}</TableCell>
                        <TableCell className="flex justify-center items-center">
                          {" "}
                          <img src={employee.image} className="h-15" />
                        </TableCell>
                        <TableCell>{employee.firstName}</TableCell>
                        <TableCell>{employee.gender}</TableCell>
                        <TableCell>{employee.birthDate}</TableCell>
                        <TableCell>{employee.address.state}</TableCell>
                        <TableCell>
                          {employee.role == "admin" ? "Active" : "Inactive"}
                        </TableCell>

                        <TableCell>
                          <svg
                            onClick={() => {
                              setOpenCollapsible(employee.id);
                            }}
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="h-15"
                            width="24"
                            height="24"
                          >
                            <path d="M12 20h9" />
                            <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
                          </svg>
                        </TableCell>

                        <TableCell>
                          <AlertDialog>
                            <AlertDialogTrigger>
                              {" "}
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="red"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="hover:scale-120"
                              >
                                <path d="M3 6h18" />
                                <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                                <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                                <line x1="10" y1="11" x2="10" y2="17" />
                                <line x1="14" y1="11" x2="14" y2="17" />
                              </svg>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                              <AlertDialogHeader>
                                <AlertDialogTitle>
                                  Are you absoultely sure?
                                </AlertDialogTitle>
                              </AlertDialogHeader>
                              <AlertDialogDescription>
                                This action cannot be undone. It will delete the
                                employee permanently.
                              </AlertDialogDescription>

                              <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction>
                                  <Button
                                    onClick={() => {
                                      setEmployees(() => {
                                        return employees.filter(
                                          (current) =>
                                            current.id !== employee.id,
                                        );
                                      });
                                    }}
                                  >
                                    continue
                                  </Button>
                                </AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell colSpan={9}>
                          <Collapsible
                            open={openCollapsible == employee.id}
                            onOpenChange={() =>
                              setOpenCollapsible(
                                openCollapsible === employee.id
                                  ? null
                                  : employee.id,
                              )
                            }
                          >
                            <CollapsibleContent>
                              {" "}
                              <Addemployeev2
                                setOpenCollapsible={setOpenCollapsible}
                                setEmployees={setEmployees}
                                employees={employees}
                                employee={employee}
                              />
                            </CollapsibleContent>
                          </Collapsible>
                        </TableCell>
                      </TableRow>
                    </React.Fragment>
                  ),
                )}
              </TableBody>
              <TableFooter className="bg-black text-white">
                <TableRow>
                  <TableCell className="text-left" colSpan={8}>
                    Total employees count:
                  </TableCell>
                  <TableCell>{employees.length}</TableCell>
                </TableRow>
              </TableFooter>
            </Table>
          </div>
        </div>
      )}
    </>
  );
}
