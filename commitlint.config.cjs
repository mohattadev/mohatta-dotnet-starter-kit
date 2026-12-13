module.exports = {
  extends: ["@commitlint/config-conventional"],
  helpUrl:
    "Use the format type(scope): description, for example fix(email): retry a failed SMTP send",
  rules: {
    // 2 = error (1 = warning), 'always' = the scope must be in this list
    "scope-enum": [
      2,
      "always",
      [
        "auth",
        "user",
        "email",
        "notification",
        "payment",
        "storage",
        "messaging",
        "scheduling",
        "reporting",
        "caching",
        "ai",
        "observability",
        "ui",
        "infra",
        "ci",
        "template",
        "workshop",
        "deps",
        "agent",
      ],
    ],
  },
};
