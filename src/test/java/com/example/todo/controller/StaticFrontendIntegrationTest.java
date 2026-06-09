package com.example.todo.controller;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.web.servlet.MockMvc;

import static org.hamcrest.Matchers.containsString;
import static org.hamcrest.Matchers.startsWith;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
class StaticFrontendIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Test
    void shouldServeIndexHtml() throws Exception {
        mockMvc.perform(get("/index.html"))
                .andExpect(status().isOk())
                .andExpect(content().contentTypeCompatibleWith("text/html"))
                .andExpect(content().string(containsString("Todo Manager")))
                .andExpect(content().string(containsString("Chrome, Firefox, Opera, and Edge")));
    }

    @Test
    void shouldServeStylesCssWithPrimaryColors() throws Exception {
        mockMvc.perform(get("/styles.css"))
                .andExpect(status().isOk())
                .andExpect(content().contentTypeCompatibleWith("text/css"))
                .andExpect(content().string(containsString("#FCDC4D")))
                .andExpect(content().string(containsString("#313D5A")))
                .andExpect(content().string(containsString("rounded-button")));
    }

    @Test
    void shouldServeNotebookMarkupInIndexHtml() throws Exception {
        mockMvc.perform(get("/index.html"))
                .andExpect(status().isOk())
                .andExpect(content().string(containsString("id=\"notebook-modal\"")))
                .andExpect(content().string(containsString("Recommended")))
                .andExpect(content().string(containsString("Blank page")));
    }

    @Test
    void shouldServeAppJsAndReferenceTodoEndpoint() throws Exception {
        mockMvc.perform(get("/app.js"))
                .andExpect(status().isOk())
                .andExpect(content().contentTypeCompatibleWith("application/javascript"))
                .andExpect(content().string(containsString("/todos")))
                .andExpect(content().string(containsString("shopping")))
                .andExpect(content().string(containsString("cumparaturi")));
    }

    @Test
    void shouldServeAppJsWithShoppingOpenAction() throws Exception {
        mockMvc.perform(get("/app.js"))
                .andExpect(status().isOk())
                .andExpect(content().contentTypeCompatibleWith("application/javascript"))
                .andExpect(content().string(containsString("Open")));
    }

    @Test
    void shouldIncludeBrowserCompatibilityMetaTags() throws Exception {
        mockMvc.perform(get("/index.html"))
                .andExpect(status().isOk())
                .andExpect(content().string(containsString("<meta http-equiv=\"X-UA-Compatible\" content=\"IE=edge\">")))
                .andExpect(content().string(containsString("<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">")));
    }
}
