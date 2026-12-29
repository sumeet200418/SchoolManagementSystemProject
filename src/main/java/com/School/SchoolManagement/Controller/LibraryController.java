package com.School.SchoolManagement.Controller;

import com.School.SchoolManagement.entity.BookIssue;
import com.School.SchoolManagement.entity.LibraryBook;
import com.School.SchoolManagement.repository.BookIssueRepository;
import com.School.SchoolManagement.repository.LibraryBookRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/library")
@RequiredArgsConstructor
public class LibraryController {
    private final LibraryBookRepository bookRepo;
    private final BookIssueRepository issueRepo;

    @GetMapping("/books")
    public List<LibraryBook> getBooks() { return bookRepo.findAll(); }

    @PostMapping("/books")
    public LibraryBook addBook(@RequestBody LibraryBook book) {
        if (book.getAvailableCopies() == null) book.setAvailableCopies(book.getTotalCopies());
        return bookRepo.save(book);
    }

    @DeleteMapping("/books/{id}")
    public ResponseEntity<Void> deleteBook(@PathVariable Long id) {
        if (!bookRepo.existsById(id)) return ResponseEntity.notFound().build();
        bookRepo.deleteById(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/issues")
    public List<BookIssue> getIssues() { return issueRepo.findAll(); }

    @PostMapping("/issues")
    public ResponseEntity<?> issueBook(@RequestBody BookIssue issue) {
        if (issue.getBookId() != null) {
            var opt = bookRepo.findById(issue.getBookId());
            if (opt.isPresent()) {
                LibraryBook b = opt.get();
                if (b.getAvailableCopies() <= 0) {
                    return ResponseEntity.badRequest().body(Map.of("message", "No copies available"));
                }
                b.setAvailableCopies(b.getAvailableCopies() - 1);
                bookRepo.save(b);
                issue.setBookTitle(b.getTitle());
            }
        }
        return ResponseEntity.ok(issueRepo.save(issue));
    }

    @PutMapping("/issues/{id}/return")
    public ResponseEntity<BookIssue> returnBook(@PathVariable Long id) {
        return issueRepo.findById(id).map(issue -> {
            LocalDate today = LocalDate.now();
            issue.setReturnDate(today);
            issue.setStatus("RETURNED");
            if (issue.getDueDate() != null && today.isAfter(issue.getDueDate())) {
                long lateDays = ChronoUnit.DAYS.between(issue.getDueDate(), today);
                issue.setFineAmount(BigDecimal.valueOf(lateDays * 10)); // Rs 10/day fine
            }
            if (issue.getBookId() != null) {
                bookRepo.findById(issue.getBookId()).ifPresent(b -> {
                    b.setAvailableCopies(b.getAvailableCopies() + 1);
                    bookRepo.save(b);
                });
            }
            return ResponseEntity.ok(issueRepo.save(issue));
        }).orElse(ResponseEntity.notFound().build());
    }
}
