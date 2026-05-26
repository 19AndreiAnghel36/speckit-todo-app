package com.example.todo.controller;

import com.example.todo.repository.TodoRepository;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;

import static org.assertj.core.api.Assertions.assertThat;
import static org.hamcrest.Matchers.hasSize;
import static org.hamcrest.Matchers.is;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
class TodoControllerIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private TodoRepository todoRepository;

    @Autowired
    private ObjectMapper objectMapper;

    @BeforeEach
    void setUp() {
        todoRepository.deleteAll();
    }

    @Test
    void shouldReturnEmptyTodoListWhenNoTodosExist() throws Exception {
        mockMvc.perform(get("/todos"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(0)));
    }

    @Test
    void shouldCreateAndRetrieveTodo() throws Exception {
        String payload = "{\"title\":\"Buy groceries\",\"description\":\"Milk and eggs\"}";

        String response = mockMvc.perform(post("/todos")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(payload))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.title", is("Buy groceries")))
                .andExpect(jsonPath("$.description", is("Milk and eggs")))
                .andExpect(jsonPath("$.completed", is(false)))
                .andExpect(jsonPath("$.createdDate").exists())
                .andReturn()
                .getResponse()
                .getContentAsString();

        long todoId = objectMapper.readTree(response).get("id").asLong();

        mockMvc.perform(get("/todos/" + todoId))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id", is((int) todoId)))
                .andExpect(jsonPath("$.title", is("Buy groceries")))
                .andExpect(jsonPath("$.description", is("Milk and eggs")))
                .andExpect(jsonPath("$.completed", is(false)));

        mockMvc.perform(get("/todos"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(1)));
    }

    @Test
    void shouldUpdateTodoAndPreserveCreatedDate() throws Exception {
        String createPayload = "{\"title\":\"Write report\",\"description\":\"Draft summary\"}";

        String createdResponse = mockMvc.perform(post("/todos")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(createPayload))
                .andExpect(status().isCreated())
                .andReturn()
                .getResponse()
                .getContentAsString();

        long todoId = objectMapper.readTree(createdResponse).get("id").asLong();
        String createdDate = objectMapper.readTree(createdResponse).get("createdDate").asText();

        String updatePayload = "{\"title\":\"Write final report\",\"description\":\"Include metrics\",\"completed\":true}";

        String updatedResponse = mockMvc.perform(put("/todos/" + todoId)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(updatePayload))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id", is((int) todoId)))
                .andExpect(jsonPath("$.title", is("Write final report")))
                .andExpect(jsonPath("$.description", is("Include metrics")))
                .andExpect(jsonPath("$.completed", is(true)))
                .andExpect(jsonPath("$.createdDate").exists())
                .andReturn()
                .getResponse()
                .getContentAsString();

        String updatedCreatedDate = objectMapper.readTree(updatedResponse).get("createdDate").asText();
        assertThat(LocalDateTime.parse(createdDate).truncatedTo(ChronoUnit.SECONDS))
                .isEqualTo(LocalDateTime.parse(updatedCreatedDate).truncatedTo(ChronoUnit.SECONDS));
    }

    @Test
    void shouldDeleteTodoAndReturnNotFoundWhenMissing() throws Exception {
        String payload = "{\"title\":\"Clean desk\",\"description\":\"Organize papers\"}";

        String createdResponse = mockMvc.perform(post("/todos")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(payload))
                .andExpect(status().isCreated())
                .andReturn()
                .getResponse()
                .getContentAsString();

        long todoId = objectMapper.readTree(createdResponse).get("id").asLong();

        mockMvc.perform(delete("/todos/" + todoId))
                .andExpect(status().isNoContent());

        mockMvc.perform(get("/todos/" + todoId))
                .andExpect(status().isNotFound());
    }

    @Test
    void shouldReturnBadRequestForInvalidPayload() throws Exception {
        mockMvc.perform(post("/todos")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"title\":\"   \"}"))
                .andExpect(status().isBadRequest());
    }

    @Test
    void shouldReturnBadRequestForNonNumericId() throws Exception {
        mockMvc.perform(get("/todos/abc"))
                .andExpect(status().isBadRequest());
    }
}
