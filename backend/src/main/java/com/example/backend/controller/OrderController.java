package com.example.backend.controller;

import com.example.backend.model.*;
import com.example.backend.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.security.Principal;
import java.util.List;
import java.time.LocalDateTime;
import java.math.BigDecimal;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/orders")
public class OrderController {
    @Autowired OrderRepository orderRepository;
    @Autowired UserRepository userRepository;
    @Autowired ProductRepository productRepository;

    @GetMapping
    public List<Order> getUserOrders(Principal principal) {
        User user = userRepository.findByUsername(principal.getName()).get();
        if (user.getRoles().stream().anyMatch(r -> r == Role.ADMIN)) {
            return orderRepository.findAll();
        }
        return orderRepository.findByUser(user);
    }
    
    @PostMapping
    public Order createOrder(Principal principal, @RequestBody List<OrderItemRequest> itemRequests) {
        User user = userRepository.findByUsername(principal.getName()).get();
        Order order = new Order();
        order.setUser(user);
        order.setOrderDate(LocalDateTime.now());
        order.setStatus("COMPLETED");
        
        List<OrderItem> items = itemRequests.stream().map(req -> {
            Product product = productRepository.findById(req.getProductId()).orElseThrow();
            OrderItem item = new OrderItem();
            item.setProduct(product);
            item.setQuantity(req.getQuantity());
            item.setPrice(product.getPrice());
            item.setOrder(order);
            return item;
        }).collect(Collectors.toList());
        
        order.setItems(items);
        order.setTotalAmount(items.stream()
            .map(item -> item.getPrice().multiply(BigDecimal.valueOf(item.getQuantity())))
            .reduce(BigDecimal.ZERO, BigDecimal::add));
            
        return orderRepository.save(order);
    }

    // DTO
    public static class OrderItemRequest {
        private Long productId;
        private int quantity;
        public Long getProductId() { return productId; }
        public void setProductId(Long productId) { this.productId = productId; }
        public int getQuantity() { return quantity; }
        public void setQuantity(int quantity) { this.quantity = quantity; }
    }
}
