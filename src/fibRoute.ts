// Endpoint for querying the fibonacci numbers


import { Request, Response } from "express";
import fibonacci from "./fib";

export default (req: Request, res: Response) => {
  const numParam = req.params?.num;
  if (typeof numParam !== "string" || !/^\d+$/.test(numParam)) {
    return res.send("Invalid input: num must be a positive integer");
  }

  const num = parseInt(numParam, 10);
  const fibN = fibonacci(num);
  let result: string;

  if (fibN < 0) {
    result = `fibonacci(${num}) is undefined`;
  } else {
    result = `fibonacci(${num}) is ${fibN}`;
  }

  res.send(result);
};
