# Take-Home Task: Browser Recording and Replay System

## Overview

Your task is to implement a **recording and replay system** for the provided Electron browser. This system should allow users to record their interactions with web pages and then replay those interactions automatically.

## Core Requirements

### 1. Recording Functionality

Implement the **🔴 Record** button to capture user interactions including:

- **Click events** - Mouse clicks on any element
- **Typing** - Text input into form fields, content-editable elements
- **Enter/Submit** - Form submissions and enter key presses
- **Navigation** - URL changes, page loads, back/forward actions

### 2. Workflow Storage

- Store recorded workflows as **JSON files** locally
- Include sufficient metadata to replay actions accurately
- Consider what information is needed to uniquely identify elements
- Think about timing, sequence, and context of actions

### 3. Workflow Management

Implement the **📂 Load Workflow** button to:

- Display a list of saved workflows
- Allow users to select and replay a workflow

### 4. Replay Engine

- Execute recorded actions in the correct sequence
- Provide error handling for failed actions

## Technical Implementation Guidelines

### Browser Integration

This browser provides you with:
- **IPC communication** between main and renderer processes
- **BrowserView** integration for web content manipulation
- **Tab management** system with event handling
- **React UI** for controls and feedback

### Key Considerations

1. **Where to capture events?**
   - Consider the difference between capturing in the renderer UI vs. the web content
   - Think about how to access the actual web page DOM

2. **Element identification strategy**
   - How will you uniquely identify elements for replay?
   - What happens when the DOM structure changes?

3. **Timing and synchronization**
   - How do you handle page load timing during replay?
   - What about asynchronous actions and animations?

4. **Data structure design**
   - What format will efficiently store and replay actions?
   - How will you handle different types of events?

## Bonus Challenges 🎯

Once you have basic recording and replay working, tackle these advanced scenarios:

### 1. Text Interaction Recording
**Challenge**: If a user clicks on text elements (like `<span>`, `<div>`, or `<p>` tags) that aren't traditionally clickable, how should you store and replay these interactions?

### 2. Dynamic Element Handling
**Challenge**: Web applications often have dynamic HTML where elements are created/destroyed or their attributes change.

- What's the most robust way to identify an element for replay?
- How do you handle elements that don't exist yet during replay?
- Consider fallback strategies when primary selectors fail

### 3. Efficient Hover Recording
**Challenge**: Hover events can be frequent and noisy. How do you record them efficiently?

- Should you record every mouse movement or just meaningful hovers?
- How do you identify when a hover triggers important UI changes?
- What's the optimal timing strategy for hover replay?

## Evaluation Criteria

### Core Functionality (Required)
- ✅ Recording basic user interactions (click, type, navigate)
- ✅ Saving workflows to local JSON files
- ✅ Loading and listing saved workflows
- ✅ Replaying workflows accurately
- ✅ Clean, understandable code structure

### Technical Excellence (Highly Valued)
- 🏆 **Browser Understanding**: Demonstrates deep knowledge of how browsers work
- 🏆 **Performance**: Efficient recording and replay mechanisms
- 🏆 **Extensibility**: Code that can be easily extended with new features

## Getting Started

1. **Explore the codebase** - Understand the existing browser architecture
2. **Debug mode** - Use `npm run dev:debug` to inspect the browser internals
3. **Plan your approach** - Think about the data flow and system design
4. **Start simple** - Implement basic click recording first, then expand
5. **Test extensively** - Try recording and replaying on different websites

## Resources

### Browser Developer Tools
```bash
npm run dev:debug  # Opens Chrome DevTools for debugging
```

### Key Files to Understand
- `src/main/browser/tabService.ts` - Browser tab management
- `src/main/ipc/` - IPC communication handlers
- `src/renderer/components/` - UI components including record buttons
- `src/interfaces/ipc.ts` - Available IPC channels

### Electron Documentation
- [BrowserView API](https://www.electronjs.org/docs/latest/api/browser-view)
- [WebContents API](https://www.electronjs.org/docs/latest/api/web-contents)
- [IPC Communication](https://www.electronjs.org/docs/latest/tutorial/ipc)

## Important Notes

- **Browser Understanding is Key**: This task is designed to test your understanding of how browsers work internally. Think about DOM manipulation, event systems, and web APIs.

- **Time Expectation**: This task is designed to take 8-12 hours depending on how deep you go into the bonus challenges. Focus on getting the core functionality working first, then tackle the advanced features.

- **Questions?** If you have any questions about the task requirements or need clarification, don't hesitate to ask. Good luck! 🚀