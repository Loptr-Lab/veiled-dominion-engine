VAR first = 0
VAR carry = 0
VAR won = false
-> END

=== opening ===
You and your partner reach a passage under the Rim. A mark beside the gate could be a warning or a promise. You can change your mind. 
+ [I think it means “Keep out.”]
    ~ first = 1
    -> begin_match
+ [I think it means “Leave a way back.”]
    ~ first = 2
    -> begin_match

=== begin_match ===
The gate begins to close. The Surveyor and the Heat Steward will have to keep it open together.
-> END

=== evidence ===
There’s another copy of the mark on the warm side of a shelter. Below it, someone has drawn a hand holding a door open for the person behind them.
{ first == 1:
    What looked like a warning to stay away might be instructions for how to return.
- else:
    You guessed there was a way back. The second mark tells you for whom: the person who hasn’t made it through yet.
}
The first crossing ends here. On the other side, you can carry a memory or keep a promise.
-> END

=== ending ===
{ won:
  { carry == 1:
    You remember which way the mark faced. Next time someone crosses, they won’t have to guess from scratch.
  - else:
    The last person reaches the threshold. You wait until they let go of your hand before you close it.
  }
- else:
  The gate closes. The lesson stops here, but the route is still there to try again.
}
-> END
