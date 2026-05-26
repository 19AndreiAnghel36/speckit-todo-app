package com.example.todo.service;

import com.example.todo.dto.TodoCreateRequest;
import com.example.todo.dto.TodoResponse;
import com.example.todo.dto.TodoUpdateRequest;
import com.example.todo.exception.TodoNotFoundException;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

@SpringBootTest
@Transactional
class TodoServiceTest {

    @Autowired
    private TodoService todoService;

    @Test
    void shouldCreateAndRetrieveTodo() {
        TodoCreateRequest request = new TodoCreateRequest("Plan sprint", "Align team goals");

        TodoResponse created = todoService.createTodo(request);

        assertThat(created.getId()).isNotNull();
        assertThat(created.getTitle()).isEqualTo("Plan sprint");
        assertThat(created.getDescription()).isEqualTo("Align team goals");
        assertThat(created.isCompleted()).isFalse();
        assertThat(created.getCreatedDate()).isNotNull();

        TodoResponse found = todoService.getTodoById(created.getId());
        assertThat(found.getTitle()).isEqualTo("Plan sprint");

        List<TodoResponse> all = todoService.getAllTodos();
        assertThat(all).hasSize(1);
    }

    @Test
    void shouldUpdateTodo() {
        TodoCreateRequest request = new TodoCreateRequest("Review PR", "Check implementation");
        TodoResponse created = todoService.createTodo(request);

        TodoUpdateRequest updateRequest = new TodoUpdateRequest("Review PR", "Check implementation and tests", true);
        TodoResponse updated = todoService.updateTodo(created.getId(), updateRequest);

        assertThat(updated.getTitle()).isEqualTo("Review PR");
        assertThat(updated.getDescription()).isEqualTo("Check implementation and tests");
        assertThat(updated.isCompleted()).isTrue();
        assertThat(updated.getCreatedDate()).isEqualTo(created.getCreatedDate());
    }

    @Test
    void shouldDeleteTodo() {
        TodoCreateRequest request = new TodoCreateRequest("Prepare demo", "Final walkthrough");
        TodoResponse created = todoService.createTodo(request);

        todoService.deleteTodo(created.getId());

        assertThatThrownBy(() -> todoService.getTodoById(created.getId()))
                .isInstanceOf(TodoNotFoundException.class);
    }
}
