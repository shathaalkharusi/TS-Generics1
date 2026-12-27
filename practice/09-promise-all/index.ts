// Task 9: promise-all (Medium)
// Load a user and the todos of the user at the same time.
//
// - Write the interface Dashboard.
// - In loadDashboard, use Promise.all with getJson<User> ("/users/1") and getJson<Todo[]> ("/users/1/todos").
// - done is the number of todos where completed is true.
// - Check: npx tsc --noEmit. Run: npx tsx index.ts
//
// Expected result:
// Leanne Graham
// 11 of 20

const API = "https://jsonplaceholder.typicode.com";
async function getJson<T>(path: string): Promise<T> {
  const response = await fetch(API + path);
  if (!response.ok) {
    throw new Error("HTTP " + response.status);
  }
  return response.json();
}

interface User { id: number; name: string; }
interface Todo { id: number; completed: boolean; }

// Write async function loadDashboard(userId: number): Promise<Dashboard>
interface Dashboard{
  name:string;
  total:number;
  done:number;
}
const userUrl =(id:number)=> `/users/${id}`;
const todosUrl =(id:number)=> `/users/${id}/todos`;

async function loadDashboard(userId: number): Promise<Dashboard>{
  const [user, todos]= await Promise.all([
    getJson<User>(userUrl(userId)),
    getJson<Todo[]>(todosUrl(userId))

  ]);
  return{
    name:user.name,
    total:todos.length,
    done:todos.filter((todo) => todo.completed).length,
  } 
}
// Dashboard has: name (text), total (number), done (number).

const dashboard = await loadDashboard(1);

console.log(dashboard.name);
console.log(dashboard.done + " of " + dashboard.total);
