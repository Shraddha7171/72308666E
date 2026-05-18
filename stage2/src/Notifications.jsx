// src/Notifications.jsx
import React, { useState, useEffect } from "react";
import {
  Container,
  Typography,
  List,
  ListItem,
  ListItemText,
  Button,
} from "@mui/material";

const Notifications = () => {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    // Example API call (replace with your own backend endpoint)
    fetch("https://jsonplaceholder.typicode.com/posts?_limit=5")
      .then((res) => res.json())
      .then((data) => {
        const formatted = data.map((item) => ({
          id: item.id,
          text: item.title,
          viewed: false, // default all as new
        }));
        setNotifications(formatted);
      })
      .catch((err) => console.error("Error fetching notifications:", err));
  }, []);

  const markAsViewed = (id) => {
    setNotifications(
      notifications.map((n) =>
        n.id === id ? { ...n, viewed: true } : n
      )
    );
  };

  return (
    <Container>
      <Typography variant="h4" gutterBottom>
        Notifications
      </Typography>
      <List>
        {notifications.map((n) => (
          <ListItem
            key={n.id}
            sx={{
              bgcolor: n.viewed ? "grey.200" : "lightblue",
              mb: 1,
              borderRadius: 1,
            }}
          >
            <ListItemText primary={n.text} />
            {!n.viewed && (
              <Button
                variant="contained"
                size="small"
                onClick={() => markAsViewed(n.id)}
              >
                Mark as Viewed
              </Button>
            )}
          </ListItem>
        ))}
      </List>
    </Container>
  );
};

export default Notifications;
