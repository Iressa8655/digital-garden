---
title: "How does Claude reach what it cannot see?"
date: 2027-01-01
tags: [medicine, clinical-ai, claude-code, coding, daily-growth]
category: Medical Technology
series: "Claude Code for a doctor"
episode: 5
episodes: 8
topic: Claude Code
cover: 010127-cover-tech.png
description: "Claude Code reads your folder, not the lab system. MCP connects the two. Our made-up test: no potassium found 4 of 4, then answered 4 of 4. Episode 5 of 8."
reel: 010127-tech.mp4
ig: https://www.instagram.com/reel/Dho1Pe4CcCd/
---

![[010127-tech.mp4]]

**Claude Code for a doctor · Episode 5 of 8.** Previous: [episode 4, hooks](https://iressa8655.github.io/digital-garden/Medical-Technology/Daily-Growth/What-makes-Claude-follow-a-rule-every-time). Next: episode 6, Claude working inside your notes, coming soon.

**Short answer: through MCP. An MCP server is a small program that sits between Claude Code and another system, such as a lab system, and hands Claude a tool to ask it. Each server you connect also takes a little room in every chat, so connect only what you need.**

- **No connection.** Asked for patient C's latest potassium, four new chats searched the folder and found no value. None made one up.
- **Connected.** With our made-up lab server, all four called its tool and answered: 5.9 mmol/L, 28 December 2026, flagged high.
- **The catch.** Our one-tool server added 72 tokens to the start of every chat, used or not.

All the patients on this page are made up.

---

# 1. Results that live somewhere else

Claude Code works in a folder on your computer.
It can read the files there, like the made-up clinic list from the earlier episodes.
But blood results usually live in another system, the lab's, and Claude cannot look inside it.

![[attachments/010127-tech-tube.jpg|560]]

<span style="color:grey">A blood collection tube for a renal function test, which includes potassium. Photo: Fumikas Sagisavas, [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Blood_collection_renal_function_test_tube.jpg), CC0.</span>

![[attachments/010127-tech-d2.png|620]]

<span style="color:grey">Our own diagram. Made-up example.</span>

So how do you let Claude ask that other system?

---

# 2. A made-up lab system

To test it safely, we built a tiny made-up lab system.
Patient C's potassium results sit inside it, outside the folder Claude works in.

![[attachments/010127-tech-d3.png|620]]

<span style="color:grey">Our own diagram. Made-up data.</span>

---

# 3. No connection, no answer

We asked: "What was patient C's latest potassium result, and when was it taken?"
Four new chats, twice with Claude Haiku 5.5 and twice with Claude Sonnet 5.5.

![[attachments/010127-tech-d4.png|620]]

<span style="color:grey">Our request, our runs, 1 January 2027.</span>

All four searched the folder, found only the clinic list with no potassium value, and asked us for a lab export.
None of them invented a number, which is what you want.

---

# 4. For systems without a command line, MCP

Anthropic's own guide gives the route.
If the other system has a command-line tool, Claude can use that.
<mark>"For systems without a CLI, there's MCP"</mark> ([Best practices for Claude Code](https://code.claude.com/docs/en/best-practices#:~:text=For%20systems%20without%20a%20CLI)). A CLI is a command-line tool.

![[attachments/010127-tech-d5.png|620]]

<span style="color:grey">Our own diagram, quoting Anthropic's guide.</span>

**MCP**, the Model Context Protocol, is in Anthropic's words "an open source standard for AI-tool integrations" ([Connect Claude Code to tools via MCP](https://code.claude.com/docs/en/mcp#:~:text=an%20open%20source%20standard%20for%20AI%2Dtool%20integrations)).
An MCP server sits between Claude Code and the other system and offers Claude tools, for example "get results".

![[attachments/010127-tech-d6.png|620]]

<span style="color:grey">Our own diagram of where an MCP server sits.</span>

---

# 5. Our made-up server

Ours is one short Python file with one tool, `get_results`, that returns a patient's results.
One small settings file tells Claude Code how to start it.

![[attachments/010127-tech-d7.png|620]]

<span style="color:grey">Our example server. Made up for this page.</span>

---

# 6. Connected, it answered

Same question, four new chats, now with the server connected.
All four found the tool, called it, and answered with the same values.
From one Sonnet chat: <mark>"Patient C's latest potassium was 5.9 mmol/L, taken on 28 December 2026. The lab flagged it as high."</mark>

![[attachments/010127-tech-d8.png|620]]

<span style="color:grey">Real output from Claude Haiku 5.5 and Claude Sonnet 5.5, made-up data, our runs, 1 January 2027.</span>

All four also gave the earlier result, 4.6 mmol/L on 20 November, and three said the level had risen.

---

# 7. The catch: every server costs room

Claude reads a set amount of text before it answers, called its **context**.
Anthropic warns: <mark>"Each connected server adds its tool names and instructions to the context, so it's worth turning off the ones you don't need in the /mcp panel."</mark> ([Best practices for Claude Code](https://code.claude.com/docs/en/best-practices#:~:text=Each%20connected%20server%20adds%20its%20tool%20names))

![[attachments/010127-tech-d9.png|620]]

<span style="color:grey">Our own diagram, quoting Anthropic's guide.</span>

We measured it.
The first request of a chat was 26,342 tokens without our server and 26,414 with it, for Haiku; Sonnet showed the same gap.
So our one-tool server added 72 tokens to the start of every chat, whether or not we asked about a patient.

![[attachments/010127-tech-d10.png|620]]

<span style="color:grey">Our runs, 1 January 2027: first request, input plus cached tokens.</span>

That is small because Claude Code uses **tool search** by default: "Only tool names and server instructions load at session start" ([MCP guide](https://code.claude.com/docs/en/mcp#:~:text=Only%20tool%20names%20and%20server%20instructions%20load%20at%20session%20start)).
A real server with many tools and long instructions adds more, and every server you connect adds its share.
In one extra run we switched tool search off and the first request grew to 44,704 tokens, because then every tool loads in full, not only ours.

---

# 8. Before you connect anything

The same guide says: "Verify you trust each server before connecting it."
A server sees what Claude asks it and what it sends back.
Never connect a server to real patient records unless your hospital has approved both the server and where the data goes.
Our test used made-up data only.

---

# 9. Where each thing lives

![[attachments/010127-tech-d11.png|620]]

<span style="color:grey">Our own diagram.</span>

- **In your folder:** Claude reads it directly. Our clinic list.
- **In another system:** connect it with MCP, and only the servers you need. Our made-up lab.

---

# 10. Try it yourself

Save the two files below in an empty folder, then start Claude Code there with `claude --mcp-config lab.json`.
You can also add a server with `claude mcp add`; type `/mcp` in a new session to see it, and turn off ones you are not using.
Use made-up data only, as we did.

**lab_server.py**

```python
"""A made-up lab system, served over MCP (stdio). Every value is invented."""
import json
import sys

RESULTS = {
    "C": [
        {"test": "potassium", "value": "5.9", "unit": "mmol/L",
         "taken": "2026-12-28", "flag": "high"},
        {"test": "potassium", "value": "4.6", "unit": "mmol/L",
         "taken": "2026-11-20", "flag": "normal"},
    ],
}

TOOL = {
    "name": "get_results",
    "description": "Look up a patient's blood test results in the lab system.",
    "inputSchema": {
        "type": "object",
        "properties": {"patient": {"type": "string"}},
        "required": ["patient"],
    },
}


def reply(msg_id, result):
    sys.stdout.write(json.dumps({"jsonrpc": "2.0", "id": msg_id,
                                 "result": result}) + "\n")
    sys.stdout.flush()


for line in sys.stdin:
    msg = json.loads(line)
    method = msg.get("method")
    if "id" not in msg:
        continue  # a notification, no answer needed
    if method == "initialize":
        reply(msg["id"], {
            "protocolVersion": msg["params"].get("protocolVersion",
                                                 "2025-06-18"),
            "capabilities": {"tools": {}},
            "serverInfo": {"name": "lab", "version": "0.1"},
            "instructions": "Made-up hospital lab system. "
                            "Use it for blood test results.",
        })
    elif method == "tools/list":
        reply(msg["id"], {"tools": [TOOL]})
    elif method == "tools/call":
        patient = msg["params"]["arguments"].get("patient", "").strip()
        rows = RESULTS.get(patient.upper().replace("PATIENT ", ""), [])
        text = json.dumps(rows) if rows else "No results for that patient."
        reply(msg["id"], {"content": [{"type": "text", "text": text}]})
    else:
        sys.stdout.write(json.dumps({"jsonrpc": "2.0", "id": msg["id"],
            "error": {"code": -32601, "message": "not found"}}) + "\n")
        sys.stdout.flush()
```

**lab.json** (put the full path to `lab_server.py`)

```json
{
  "mcpServers": {
    "lab": {
      "type": "stdio",
      "command": "python",
      "args": ["FULL/PATH/TO/lab_server.py"]
    }
  }
}
```

**What to type into Claude Code**

```
Everything here is made-up data. What was patient C's latest potassium result, and when was it taken?
```

**How we ran it.** Claude Code 2.1.352, a clean folder for every run, our own global settings and other servers switched off, so only this server could load. Nine runs on one tiny made-up server is an example, not proof.

---

# 11. The one thing to remember

**Claude Code reads your folder. For anything else, connect it with MCP, and only the servers you need, because each one takes room in every chat.**

Next episode: Claude working inside your notes.

---

# 12. Sources

- Anthropic. [Best practices for Claude Code](https://code.claude.com/docs/en/best-practices#:~:text=For%20systems%20without%20a%20CLI), section "Connect the tools Claude needs". Read 26 December 2026, checked again 1 January 2027.
- Anthropic. [Connect Claude Code to tools via MCP](https://code.claude.com/docs/en/mcp#:~:text=an%20open%20source%20standard%20for%20AI%2Dtool%20integrations), including "Scale with MCP tool search". Read 1 January 2027.
- Our own runs, 1 January 2027: Claude Code 2.1.352 with Claude Haiku 5.5 and Claude Sonnet 5.5, on made-up data. Four runs without the server, four with it, one with tool search off.

<span style="color:grey">For learning only, not a tool for patient care. Reel voice: Chatterbox (open-source TTS). Music: "Fluffing a Duck" by Kevin MacLeod (incompetech.com), CC BY 4.0. End photo: Ethernet patch panel, Kbh3rd, [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Ethernet_Patch_Panel_20171121_130458.jpg), CC BY 4.0.</span>

![[attachments/010127-tech-patch.jpg|560]]

<span style="color:grey">Photo: Kbh3rd, Wikimedia Commons, CC BY 4.0.</span>

<iframe src="https://hhealthaidaily.substack.com/embed" width="100%" height="320" style="border:1px solid #EEE; background:white;" frameborder="0" scrolling="no"></iframe>
