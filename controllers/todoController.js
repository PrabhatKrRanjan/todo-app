const Todo = require('../model/todoModel');

// Get all todos
const getTodo = async (req, res)=> {
    try {
        const todos = await Todo.find();  
        res.status(200).json({
            success: true,
            count: todos.length,
            data: todos
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Server Error'
        })
    }

}

// Create a new todo
const createTodo = async (req, res) => {
    try {
        const todo = await Todo.create(req.body);
        res.status(201).json({
            success: true,
            message: 'Todo created successfully',
            data: todo
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Server Error'
        })
    }
}

// Delete a todo with id
const deleteTodo = async (req, res) => {
    try {
        const todo = await Todo.findByIdAndDelete(req.params.id);
        if (!todo) {
            return res.status(404).json({
                success: false,
                message: 'Todo not found'
            });
        }
        res.status(200).json({
            success: true,
            message: 'Todo deleted successfully'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Server Error'
        })
    }
}

// Update a todo with id
const updateTodo = async (req, res) => {
    try {
        const todo = await Todo.findByIdAndUpdate(req.params.id, { isCompleted: true }, {returnDocument: 'after', runValidators: true});
        if (!todo) {
            return res.status(404).json({
                success: false,
                message: 'Todo not found'
            });
        }

        return res.status(200).json({
            success: true,
            message: 'Todo updated successfully',
            data: todo
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    getTodo,
    createTodo,
    deleteTodo,
    updateTodo
}
