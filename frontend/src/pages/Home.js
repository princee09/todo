import React from 'react';
import TodoList from '../components/TodoList';

const Home = () => {
  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold text-center mb-6">Todo List</h1>
      <TodoList />
    </div>
  );
};

export default Home;