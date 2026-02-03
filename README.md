Project Overview:
It is a employee management portal. Admin can login using credentials and can access Dashboard page.
In Dashboard page, he can view employees data such as ID, fullname, profile image, status, state, gender in table format.
Admin can:
delete any employee
update or modify any employee
add new employee
sort employees by filters

Tech stack used:
React js 19
Tailwind CSS 4
Vite 7
Shad cn UI

Steps to run the project locally:
Download the github repository.
Make sure you have vite installed.
In the command prompt, run command - npm i -> which will install the necessary libraries and packages for running the application.
TO run the application -> run command -> npm run dev.
these are the mock credentials :
username : madhuri@bookxpert.com
password : bookxpert

Assumptions:
when a user is being created for the first time, the users status is set active by default. So setting up status manually is not given to the Admin.
While modifyng the employee, ID cannot be modified , only personal details are modified.

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
