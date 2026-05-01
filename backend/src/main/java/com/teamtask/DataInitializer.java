package com.teamtask;

import com.teamtask.model.Role;
import com.teamtask.model.User;
import com.teamtask.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
public class DataInitializer {

    @Bean
    public CommandLineRunner initData(UserRepository userRepository, PasswordEncoder encoder) {
        return args -> {
            if (userRepository.findByUsername("ashritha").isEmpty()) {
                userRepository.save(User.builder().username("ashritha").email("ashritha@test.com").password(encoder.encode("password123")).role(Role.ROLE_ADMIN).build());
            }
            if (userRepository.findByUsername("sweety").isEmpty()) {
                userRepository.save(User.builder().username("sweety").email("sweety@test.com").password(encoder.encode("password123")).role(Role.ROLE_ADMIN).build());
            }
            if (userRepository.findByUsername("sruthi").isEmpty()) {
                userRepository.save(User.builder().username("sruthi").email("sruthi@test.com").password(encoder.encode("password123")).role(Role.ROLE_ADMIN).build());
            }
        };
    }
}
