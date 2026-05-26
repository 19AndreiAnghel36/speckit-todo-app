package com.example.todo.repository;

import com.example.todo.model.Todo;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;

import java.time.LocalDateTime;

import static org.assertj.core.api.Assertions.assertThat;

@DataJpaTest
class TodoRepositoryTest {

    @Autowired
    private TodoRepository todoRepository;

    @Test
    void shouldPersistAndLoadTodo() {
        Todo todo = new Todo();
        todo.setTitle("Finish feature");
        todo.setDescription("Add CRUD endpoints");
        todo.setCompleted(false);
        todo.setCreatedDate(LocalDateTime.now());

        Todo saved = todoRepository.save(todo);

        assertThat(saved.getId()).isNotNull();
        assertThat(todoRepository.findById(saved.getId())).isPresent();
    }
}
