import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addTodo, toggleTodo, deleteTodo, updateTodo } from './todoSlice';
import { Container, Row, Col, Form, Button, ListGroup, InputGroup } from 'react-bootstrap';

export function TodoApp() {
  const [text, setText] = useState('');
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState('');

  const todos = useSelector(state => state.todos);
  const dispatch = useDispatch();

  const handleAdd = () => {
    if (text.trim() === '') return;
    dispatch(addTodo(text));
    setText('');
  };

  return (
    <Container 
      className="d-flex justify-content-center align-items-center vh-100"
    >
      <Row className="w-100 justify-content-center">
        <Col md={6} lg={5}>
          <h2 className="text-center mb-4 fw-bold fs-1">Todo List</h2>

          {/* Input Section */}
          <InputGroup className="mb-4">
            <Form.Control
              type="text"
              size="lg"   // 👈 makes input box bigger
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Add a new todo"
              className="fs-5"  // 👈 larger text
            />
            <Button variant="primary" size="lg" onClick={handleAdd}>
              Add
            </Button>
          </InputGroup>

          {/* Todo List */}
          <ListGroup>
            {todos.map(todo => (
              <ListGroup.Item
                key={todo.id}
                variant={todo.completed ? 'success' : ''}
                className="d-flex justify-content-between align-items-center fs-5 py-3"
              >
                {editId === todo.id ? (
                  <InputGroup>
                    <Form.Control
                      type="text"
                      size="lg"
                      value={editText}
                      onChange={(e) => setEditText(e.target.value)}
                      className="fs-5"
                    />
                    <Button
                      variant="success"
                      size="lg"
                      onClick={() => {
                        dispatch(updateTodo({ id: todo.id, newText: editText }));
                        setEditId(null);
                        setEditText('');
                      }}
                    >
                      Save
                    </Button>
                    <Button
                      variant="secondary"
                      size="lg"
                      onClick={() => setEditId(null)}
                    >
                      Cancel
                    </Button>
                  </InputGroup>
                ) : (
                  <>
                    <span
                      onClick={() => dispatch(toggleTodo(todo.id))}
                      style={{
                        textDecoration: todo.completed ? 'line-through' : 'none',
                        cursor: 'pointer'
                      }}
                    >
                      {todo.text}
                    </span>
                    <div>
                      <Button
                        variant="warning"
                        size="sm"
                        className="me-2"
                        onClick={() => {
                          setEditId(todo.id);
                          setEditText(todo.text);
                        }}
                      >
                        ✏️
                      </Button>
                      <Button
                        variant="danger"
                        size="sm"
                        onClick={() => dispatch(deleteTodo(todo.id))}
                      >
                        ❌
                      </Button>
                    </div>
                  </>
                )}
              </ListGroup.Item>
            ))}
          </ListGroup>
        </Col>
      </Row>
    </Container>
  );
}
