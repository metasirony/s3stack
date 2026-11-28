---
name: finish-grilling
description: "Заверши grilling по просьбе пользователя: «заканчиваем обсуждение», «подведём итог», finish grilling. Подтверди основные тезисы и сохрани короткий отчёт."
---

# Finish grilling

End the interview when the user asks to wrap up, even if questions remain.

## Confirm understanding

Read and apply [in-your-own-words](../../pstack/in-your-own-words/SKILL.md).
Briefly restate the goal and the main decisions the user has made. Mention an
important limit or unresolved choice when it changes what happens next.

Ask whether you understood correctly and wait. Correct the affected points
after feedback. If the same understanding was already confirmed, proceed.
The user approves the main ideas; they do not need to review the full report.

## Write the report

After confirmation, distill the discussion into a compact report for the next
agent. Include consequential details already settled in the conversation,
without adding decisions or requirements. No second review is needed.

Write the recap and report prose in Russian. Keep the report headings in
English, exactly as shown below:

```markdown
# Task
The goal, expected result, and any important limits.

## Agreed
Decisions, constraints, and how to recognize the intended result.

## Open
Unresolved questions and whether they block the next work.

## Materials
Links to useful research, prototypes, or other existing artifacts.
```

Keep all four headings, even when a section is empty. Leave empty sections
blank. Keep one compact issue comment: preserve
what the next agent needs and link existing material instead of copying it.
Let the implementer choose the implementation steps. Leave unanswered choices
explicitly open and finish without restarting the interview.

## Save

Post the report as a comment on the corresponding issue. If no issue is known
or it cannot be updated, save a Markdown file and explain where it was saved.
Return the link or path.

Finishing the interview alone does not start implementation or worker chats.
Continue them only when already requested.
