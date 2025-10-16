import { useEffect, useState } from "react";

type ExpenseType = {
  id: number;
  name: string;
};

export const Expenses = () => {
  const [expenseTypeList, setExpenseTypeList] = useState<ExpenseType[]>([]);
  useEffect(() => {
    fetch("http://localhost:5000/expense-types")
      .then((response) => response.json())
      .then((res) => {
        console.log(res);
        setExpenseTypeList(res.data);
      })
      .catch((error) => console.error("Error fetching expenses:", error));
  }, []);

  const handleAddExpenseType = () => {
    const name = (
      document.querySelector('input[name="name"]') as HTMLInputElement
    ).value;
    console.log(name);
    fetch("http://localhost:5000/expense-types", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name }),
    })
      .then((response) => response.json())
      .then((res) => {
        console.log("Expense type added:", res);
        setExpenseTypeList([...expenseTypeList, res.data]);
      })
      .catch((error) => console.error("Error adding expense type:", error));
  };

  return (
    <div>
      <h1>Expenses Component</h1>
      <div>
        <input
          type="text"
          name="name"
          placeholder="create a new expense type"
        />
        <button type="button" onClick={() => handleAddExpenseType()}>
          Add Expense Type
        </button>
      </div>
      <div>
        <ul>
          {expenseTypeList?.map((expenseType) => (
            <li key={expenseType.id}>{expenseType.name}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};
