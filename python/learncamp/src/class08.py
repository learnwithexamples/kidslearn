"""LearnCamp Class 8 — Debugging & a board-game project (Four in a Row)."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / 'tools'))
from lc import Problem, lines, ints  # noqa: E402


# ── Helpers for building tests ───────────────────────────────────────────
def rl(r, n, lo, hi):
    """n random integers in [lo, hi]."""
    return [r.randint(lo, hi) for _ in range(n)]


def nl(xs):
    """n on one line, the n numbers on the next."""
    return lines(len(xs), ints(xs))


DIRS = ((0, 1), (1, 0), (1, 1), (1, -1))


def new_board(R, C):
    return [['.'] * C for _ in range(R)]


def land(b, c):
    """Row where a piece dropped in column c (from 0) lands, or -1 if full."""
    for i in range(len(b) - 1, -1, -1):
        if b[i][c] == '.':
            return i
    return -1


def won_at(b, i, j, K):
    R, C, p = len(b), len(b[0]), b[i][j]
    for di, dj in DIRS:
        n = 1
        for s in (1, -1):
            a, c = i + s * di, j + s * dj
            while 0 <= a < R and 0 <= c < C and b[a][c] == p:
                n += 1
                a, c = a + s * di, c + s * dj
        if n >= K:
            return True
    return False


def any_line(b, p, K):
    return any(b[i][j] == p and won_at(b, i, j, K) for i in range(len(b)) for j in range(len(b[0])))


def random_game(r, R, C, K, upto=None, stop=True, centre=0.0):
    """Play random legal moves. Returns (moves 1-based, board, winner or None, moves made)."""
    b, moves, p, win = new_board(R, C), [], 'X', None
    while upto is None or len(moves) < upto:
        free = [c for c in range(C) if b[0][c] == '.']
        if not free:
            break
        if centre and r.random() < centre:
            free.sort(key=lambda c: abs(2 * c - (C - 1)))
            free = free[:2]
        c = r.choice(free)
        i = land(b, c)
        b[i][c] = p
        moves.append(c + 1)
        if won_at(b, i, c, K):
            win = p
            if stop:
                break
        p = 'O' if p == 'X' else 'X'
    return moves, b, win


def position(r, R, C, K, lo=0, hi=None, centre=0.3):
    """A reachable position with no winner and at least one empty cell."""
    while True:
        hi2 = R * C - 1 if hi is None else min(hi, R * C - 1)
        moves, b, win = random_game(r, R, C, K, upto=r.randint(lo, hi2), centre=centre)
        if win is None and any('.' in row for row in b):
            return b


def rows(b):
    return [''.join(row) for row in b]


def brd(b, K=None):
    """Board input: 'R C' or 'R C K', then the rows."""
    head = f'{len(b)} {len(b[0])}' + ('' if K is None else f' {K}')
    return lines(head, *rows(b))


def from_rows(*rs):
    return [list(s) for s in rs]


RULES = ('<p class="lc-small">Project reminder (tutorial sections 6 to 9): the board has <code>R</code> rows and <code>C</code> '
         'columns. Row 1 is the top row and column 1 is on the left. <code>.</code> is an empty cell; <code>X</code> and '
         '<code>O</code> are pieces. X always moves first. A piece dropped into a column falls to the lowest empty cell. '
         'A player who gets <code>K</code> pieces in a straight line (across, down or diagonal) wins.</p>')

BOARD_IN = ('then <code>R</code> lines of <code>C</code> characters each (<code>.</code>, <code>X</code> or <code>O</code>), '
            'top row first')

SHOW_OUT = ('the board as the project\'s <code>show</code> function prints it: each row with its cells separated by single '
            'spaces, then a line of <code>2C − 1</code> dashes, then the column numbers <code>1 … C</code> separated by spaces')

SHOW_PY = r'''
def show(board):
    for row in board:
        print(' '.join(row))
    C = len(board[0])
    print('-' * (2 * C - 1))
    print(' '.join(str(c) for c in range(1, C + 1)))
'''

LAND_PY = r'''
def landing_row(board, c):
    """Row where a piece dropped in column c (counted from 0) lands; -1 if full."""
    for r in range(len(board) - 1, -1, -1):
        if board[r][c] == '.':
            return r
    return -1
'''

WIN_PY = r'''
def run_length(board, r, c, dr, dc):
    """How many more of board[r][c]'s pieces follow (r, c) in direction (dr, dc)."""
    p = board[r][c]
    n = 0
    r, c = r + dr, c + dc
    while 0 <= r < len(board) and 0 <= c < len(board[0]) and board[r][c] == p:
        n += 1
        r, c = r + dr, c + dc
    return n


def wins_at(board, r, c, K):
    """Does the piece at (r, c) sit in a line of at least K?"""
    for dr, dc in ((0, 1), (1, 0), (1, 1), (1, -1)):
        if 1 + run_length(board, r, c, dr, dc) + run_length(board, r, c, -dr, -dc) >= K:
            return True
    return False
'''


CLASS = dict(
    id=8,
    title='Debugging & A Board-Game Project',
    blurb='Plan a program, read error messages, hunt bugs and test edge cases, then build a complete Four in a Row game, '
          'one function at a time.',
    summary='''
<p>Real programs are never right the first time. Good programmers are not the ones who make no mistakes. They are
the ones who <strong>plan</strong> before typing, <strong>read</strong> what Python tells them when it goes wrong,
and <strong>test</strong> the awkward cases before anyone else does. This class practises all three, first on short
simulations (robots, dice races, lifts, queues, a snake) and then on a real project: a complete game of
<strong>Four in a Row</strong>, built from small functions you test one at a time, ending with a referee that
checks every move of a game.</p>
<ul>
    <li>Planning a 20–30 line program as <em>input → state → rules → output</em>.</li>
    <li>Reading a traceback from the bottom up: the error type, the message and the line number.</li>
    <li>The classic bugs: off-by-one, <code>=</code> vs <code>==</code>, the <code>or</code> trap, wrong indentation,
        changing a list while looping over it, <code>[[0] * m] * n</code>, text that should have been a number,
        <code>b = a</code> that doesn't copy, a function that forgets to <code>return</code>.</li>
    <li>Hunting bugs with debug prints and by tracing a small test by hand in a table.</li>
    <li>Testing edge cases, and checking a fast solution against a simple, slow one.</li>
    <li>Simulations: keep the state in variables and lists, then apply the rules one step at a time.</li>
    <li>The project: board representation, printing, legal moves, dropping a piece, finding a winner, the turn loop,
        replaying games, a simple computer player, perfect play on a tiny board, and the full referee.</li>
</ul>''',
    tutorial=[
        dict(h='Plan first: input, state, rules, output', html='''
<p>A 25-line program is too long to write in one go and hope. Before typing any code, answer four questions,
and write the answers down as comments:</p>
<table>
<tr><th>Step</th><th>Question</th><th>Dice race example</th></tr>
<tr><td><strong>Input</strong></td><td>What do I read, and in what shape?</td><td>the number of rolls, then the rolls</td></tr>
<tr><td><strong>State</strong></td><td>What do I need to remember while the program runs?</td><td>where each player stands, whose turn it is, the winner</td></tr>
<tr><td><strong>Rules</strong></td><td>How does one step change the state?</td><td>move forward by the roll, but never past square 20</td></tr>
<tr><td><strong>Output</strong></td><td>What exactly do I print, and when?</td><td>who won, or that nobody has won yet</td></tr>
</table>
<p>Then each answer turns into a small piece of code. A rule that is more than a line or two becomes a
<strong>function</strong>, so the main loop reads almost like the plan:</p>
<pre class="try" data-input="8\\n6 5 6 6 6 4 3 5">GOAL = 20

def take_turn(pos, roll):
    """Rule: move forward by the roll, but never past the goal."""
    if pos + roll &lt;= GOAL:
        pos = pos + roll
    return pos

# input
n = int(input())
rolls = list(map(int, input().split()))
# state
pos = [0, 0]          # where player 1 and player 2 stand
player = 0            # whose turn: 0 or 1
winner = -1           # -1 means nobody yet
# rules, one step at a time
for roll in rolls:
    pos[player] = take_turn(pos[player], roll)
    if pos[player] == GOAL:
        winner = player
        break
    player = 1 - player
# output
if winner == -1:
    print('no winner yet', pos)
else:
    print('player', winner + 1, 'wins')</pre>
<p>Player 1 reaches 18 and then rolls a 3, which would overshoot, so they stay. Player 2 rolls the exact 5 they need.</p>
<div class="lc-key">Plan the <em>state</em> carefully: it is everything the program must remember from one step to
the next. Most simulation bugs are a piece of state that was forgotten, reset at the wrong moment, or updated
in the wrong order.</div>'''),
        dict(h='Reading an error message', html='''
<p>When Python crashes it prints a <strong>traceback</strong>. It looks scary, but it is a precise report.
Read it <strong>from the bottom up</strong>: the last line names the error and says what went wrong; the line
above it says <em>where</em> (the line number). Run this:</p>
<pre class="try">scores = [70, 85, 90]
total = 0
for i in range(4):
    total += scores[i]
print(total)</pre>
<p>The bottom line says <code>IndexError: list index out of range</code>, and the line number points at
<code>total += scores[i]</code>. The list has 3 items (indexes 0, 1, 2) but the loop asks for index 3. The fix is
<code>range(len(scores))</code>, or simply <code>for s in scores</code>.</p>
<p>When the crash happens inside a function, the traceback shows the whole chain of calls. The <em>last</em>
place listed is where it broke; the one above it is the line that called that function:</p>
<pre class="try">def average(nums):
    return sum(nums) / len(nums)

print(average([4, 6]))
print(average([]))</pre>
<p>The function is fine for <code>[4, 6]</code> but crashes with <code>ZeroDivisionError</code> for an empty
list. The function line tells you <em>what</em> broke; the calling line tells you <em>which input</em> broke it.</p>
<table>
<tr><th>Error</th><th>What it usually means</th></tr>
<tr><td><code>SyntaxError</code></td><td>Python cannot even read the line: a missing <code>:</code> or bracket, or <code>=</code> where <code>==</code> was meant.</td></tr>
<tr><td><code>IndentationError</code></td><td>The spaces at the start of a line don't match the block it belongs to.</td></tr>
<tr><td><code>NameError</code></td><td>A misspelt name, or a variable used before it was given a value (or one that only lives inside a function).</td></tr>
<tr><td><code>TypeError</code></td><td>Mixing things that don't go together: <code>'5' + 1</code>, <code>len(None)</code>, calling a function with the wrong number of arguments.</td></tr>
<tr><td><code>ValueError</code></td><td>Right type, impossible value: <code>int('abc')</code>, or unpacking 3 numbers into 2 names.</td></tr>
<tr><td><code>IndexError</code></td><td>A list or string index past the end: almost always an off-by-one.</td></tr>
<tr><td><code>ZeroDivisionError</code></td><td>Dividing by zero, often because a list or count was empty.</td></tr>
</table>
<pre class="try" data-input="11">age = input()
print(age + 1)       # TypeError: input() always gives text</pre>
<div class="lc-tip">The line number in a traceback is where Python <em>noticed</em> the problem. The real mistake is
often a line or two earlier, for example a missing <code>)</code> on the line before a <code>SyntaxError</code>.</div>'''),
        dict(h="Bugs that don't crash", html='''
<p>The nastiest bugs give no error at all, only a wrong answer. These are the ones that catch everybody:</p>
<table>
<tr><th>Bug</th><th>Wrong</th><th>Right</th></tr>
<tr><td>Off-by-one</td><td><code>for i in range(1, n):</code> to reach n</td><td><code>range(1, n + 1)</code></td></tr>
<tr><td><code>=</code> vs <code>==</code></td><td><code>if x = 5:</code> (crash) or <code>x == 5</code> on its own line (does nothing)</td><td><code>==</code> compares, <code>=</code> stores</td></tr>
<tr><td>The <code>or</code> trap</td><td><code>if ch == 'a' or 'e':</code> (always true!)</td><td><code>if ch == 'a' or ch == 'e':</code> or <code>if ch in 'ae':</code></td></tr>
<tr><td>Indentation</td><td><code>print</code> inside the loop prints every time</td><td>un-indent it to print once, after the loop</td></tr>
<tr><td>Reset in the loop</td><td><code>total = 0</code> inside the loop</td><td>set it once, before the loop</td></tr>
<tr><td>Text, not a number</td><td><code>a = input()</code> then <code>a + b</code> glues text</td><td><code>a = int(input())</code></td></tr>
<tr><td>Bad starting value</td><td><code>best = 0</code> when all numbers may be negative</td><td><code>best = nums[0]</code></td></tr>
<tr><td>Shared rows</td><td><code>[[0] * m] * n</code></td><td><code>[[0] * m for _ in range(n)]</code></td></tr>
<tr><td>Not a copy</td><td><code>b = a</code> then <code>b.sort()</code> also sorts <code>a</code></td><td><code>b = a[:]</code> or <code>b = sorted(a)</code></td></tr>
<tr><td>Forgotten <code>return</code></td><td>the function changes a local variable and ends</td><td><code>return</code> the value and store it: <code>x = f(x)</code></td></tr>
</table>
<p>Try the <code>or</code> trap. Python reads <code>ch == 'a' or 'e'</code> as <code>(ch == 'a') or 'e'</code>, and a
non-empty string like <code>'e'</code> counts as true:</p>
<pre class="try">count = 0
for ch in 'xyz':
    if ch == 'a' or 'e':
        count += 1
print(count)              # 3, but 'xyz' has no a or e!</pre>
<p>Removing items from a list while a <code>for</code> loop walks over it skips items: after a removal everything
shifts left, and the loop steps over the item that slid into the gap.</p>
<pre class="try">a = [5, -1, -2, 7, -3]
for x in a:
    if x &lt; 0:
        a.remove(x)
print(a)                  # [5, -2, 7]: the -2 survived!

a = [5, -1, -2, 7, -3]
keep = []
for x in a:               # build a new list instead
    if x &gt;= 0:
        keep.append(x)
print(keep)</pre>
<p>And a function that changes its own copy of a variable changes nothing outside it:</p>
<pre class="try">def add_bonus(score):
    score = score + 10    # this score lives only inside the function

points = 50
add_bonus(points)
print(points)             # still 50

def with_bonus(score):
    return score + 10

points = with_bonus(points)
print(points)             # 60</pre>
<div class="lc-warn">A program that gives the right answer on the example can still be wrong. Most of these bugs only
show up on particular inputs: a negative number, two equal values, an empty list, the very last item.</div>'''),
        dict(h='Hunting a bug: print it, trace it by hand', html='''
<p>This function should return the second largest number in a list (if the largest appears twice, the second
largest equals it). It looks reasonable, but the answers are wrong:</p>
<pre class="try">def second_largest(nums):
    best = nums[0]
    second = nums[0]
    for x in nums:
        if x &gt; best:
            second = best
            best = x
    return second

print(second_largest([3, 9, 5]))    # should be 5
print(second_largest([9, 3, 5]))    # should be 5</pre>
<p><strong>Method 1: debug prints.</strong> Print the state at each step and compare it with what you expected.
Label every print so you know which line produced it:</p>
<pre class="try">def second_largest(nums):
    best = nums[0]
    second = nums[0]
    for x in nums:
        if x &gt; best:
            second = best
            best = x
        print('  x =', x, ' best =', best, ' second =', second)   # DEBUG
    return second

print(second_largest([3, 9, 5]))</pre>
<p><strong>Method 2: trace by hand.</strong> Take the smallest input that goes wrong and fill in a table, one
row per loop step, doing exactly what the code says (not what you meant it to say):</p>
<table>
<tr><th>step</th><th>x</th><th><code>x &gt; best</code>?</th><th>best</th><th>second</th><th>what should happen</th></tr>
<tr><td>start</td><td></td><td></td><td>9</td><td>9</td><td>second should not start at 9</td></tr>
<tr><td>1</td><td>9</td><td>no</td><td>9</td><td>9</td><td></td></tr>
<tr><td>2</td><td>3</td><td>no</td><td>9</td><td>9</td><td></td></tr>
<tr><td>3</td><td>5</td><td>no</td><td>9</td><td>9</td><td>5 is bigger than second: second should become 5</td></tr>
</table>
<p>The table shows two bugs: <code>second</code> starts at the wrong value, and a number between
<code>second</code> and <code>best</code> is ignored. The fixed version:</p>
<pre class="try">def second_largest(nums):
    best = max(nums[0], nums[1])
    second = min(nums[0], nums[1])
    for x in nums[2:]:
        if x &gt; best:
            second = best
            best = x
        elif x &gt; second:
            second = x
    return second

print(second_largest([3, 9, 5]), second_largest([9, 3, 5]), second_largest([4, 4]))</pre>
<div class="lc-key">Debug with the <strong>smallest</strong> input that fails: three numbers are easy to trace, a
hundred are not. And remove every debug print before you submit: the judge reads everything you print.</div>'''),
        dict(h='Testing edge cases', html='''
<p>Before you submit, test your program on the inputs most likely to break it. Here is a checklist:</p>
<ul>
    <li><strong>Smallest:</strong> <code>n = 1</code>, an empty list, a 1 × 1 grid, a one-letter word.</li>
    <li><strong>Largest:</strong> the biggest size allowed: is it fast enough?</li>
    <li><strong>All the same:</strong> every number equal, or every cell empty.</li>
    <li><strong>Ties:</strong> two answers equally good: which one does the statement ask for?</li>
    <li><strong>Boundaries:</strong> a score of exactly 50 when the rule says "50 or more"; the first and last item.</li>
    <li><strong>Signs:</strong> negative numbers and zero.</li>
    <li><strong>Order:</strong> input that is already sorted, or sorted backwards.</li>
</ul>
<p>A powerful trick is to write a second, <em>slow but obviously correct</em> solution and compare the two on
thousands of small random inputs. When they disagree you get the exact input to trace by hand:</p>
<pre class="try">import random

def second_largest(nums):            # the clever one
    best = max(nums[0], nums[1])
    second = min(nums[0], nums[1])
    for x in nums[2:]:
        if x &gt; best:
            second = best
            best = x
        elif x &gt; second:
            second = x
    return second

def slow(nums):                      # the obviously correct one
    return sorted(nums)[-2]

bad = 0
for test in range(1000):
    nums = [random.randint(-5, 5) for _ in range(random.randint(2, 6))]
    if second_largest(nums) != slow(nums):
        print('different on', nums)
        bad += 1
print(bad, 'disagreements')</pre>
<div class="lc-tip">Use <em>small</em> random tests: numbers from −5 to 5 and lists of 2 to 6 items produce lots of
ties and negatives, exactly where bugs hide, and a failing case is short enough to trace by hand.</div>'''),
        dict(h='Project: the board and how to show it', html='''
<p>Now the project. <strong>Four in a Row</strong> is played on an upright grid with <code>R</code> rows and
<code>C</code> columns (the classic size is 6 rows and 7 columns). Two players, <code>X</code> and <code>O</code>,
take turns, and X always goes first. On your turn you choose a column and drop a piece in; it falls to the lowest
empty cell of that column. The first player to make a line of <code>K</code> of their own pieces (usually 4)
across, down or diagonally wins. If the board fills up and nobody has a line, the game is a draw.</p>
<p><strong>Representation.</strong> The board is a list of rows, each a list of one-character strings. Row 0 is the
<em>top</em>, so pieces pile up from row <code>R - 1</code>. Problems number rows and columns from 1, so column 4 on
the screen is <code>c = 3</code> in the code.</p>
<table>
<tr><th></th><th>col 0</th><th>col 1</th><th>col 2</th><th>col 3</th></tr>
<tr><th>row 0 (top)</th><td>.</td><td>.</td><td>.</td><td>.</td></tr>
<tr><th>row 1</th><td>.</td><td>X</td><td>.</td><td>.</td></tr>
<tr><th>row 2 (bottom)</th><td>O</td><td>X</td><td>O</td><td>.</td></tr>
</table>
<p>The input gives a board as <code>R</code> lines of characters. <code>list(input())</code> turns each line into a
row we can change. Printing is the job of one small function, <code>show</code>, used by every later step:</p>
<pre class="try" data-input="3 4\\n....\\n.X..\\nOXO.">def read_board(R):
    return [list(input()) for _ in range(R)]

def show(board):
    for row in board:
        print(' '.join(row))
    C = len(board[0])
    print('-' * (2 * C - 1))
    print(' '.join(str(c) for c in range(1, C + 1)))

R, C = map(int, input().split())
board = read_board(R)
show(board)</pre>
<p>A fresh board is <code>[['.'] * C for _ in range(R)]</code>: a <em>new</em> list for every row (remember the
<code>[[0] * m] * n</code> trap!). Whose turn it is can be worked out from the board alone: X moves first, so when
the counts are equal it is X's turn, and when X has one more it is O's.</p>
<div class="lc-key">Build the project as small functions, each with one job, and test each one on its own before you
use it in the next. The problems at the end of this class follow exactly that path.</div>'''),
        dict(h='Project: legal moves and dropping a piece', html='''
<p>A move is a column. It is <strong>legal</strong> if the column exists and its top cell is still empty. To drop
a piece, scan the column from the bottom up for the first empty cell:</p>
<pre class="try">def landing_row(board, c):
    """Row where a piece dropped in column c (from 0) lands; -1 if the column is full."""
    for r in range(len(board) - 1, -1, -1):
        if board[r][c] == '.':
            return r
    return -1

def is_legal(board, c):
    return 0 &lt;= c &lt; len(board[0]) and board[0][c] == '.'

def drop(board, c, player):
    r = landing_row(board, c)
    board[r][c] = player
    return r                       # handy: the win check needs to know where it landed

board = [['.'] * 4 for _ in range(3)]
for c in [1, 1, 2, 1]:
    print('column', c + 1, 'legal?', is_legal(board, c))
    if is_legal(board, c):
        drop(board, c, 'X')
print(is_legal(board, 1), is_legal(board, 7))
for row in board:
    print(' '.join(row))</pre>
<p>Notice the order inside <code>is_legal</code>: the range check comes first, so <code>board[0][c]</code> is never
reached with a column that doesn't exist. <code>and</code> stops as soon as one side is false.</p>
<div class="lc-warn">Python lets you write <code>board[0][-1]</code>: a column of <code>-1</code> silently means
"the last column". Always check <code>0 &lt;= c &lt; C</code> yourself before using a column that came from the
input.</div>'''),
        dict(h='Project: who has won?', html='''
<p>A line can run in four directions: across <code>(0, 1)</code>, down <code>(1, 0)</code>, and the two diagonals
<code>(1, 1)</code> and <code>(1, -1)</code>. (The other four directions are the same lines walked backwards.)</p>
<p>After a move, only lines through the <em>new</em> piece can have just been completed. So count how many of the
same pieces continue from it in one direction, add how many continue in the opposite direction, and add 1 for the
piece itself:</p>
<pre class="try">def run_length(board, r, c, dr, dc):
    """How many more of board[r][c]'s pieces follow (r, c) in direction (dr, dc)."""
    p = board[r][c]
    n = 0
    r, c = r + dr, c + dc
    while 0 &lt;= r &lt; len(board) and 0 &lt;= c &lt; len(board[0]) and board[r][c] == p:
        n += 1
        r, c = r + dr, c + dc
    return n

def wins_at(board, r, c, K):
    for dr, dc in ((0, 1), (1, 0), (1, 1), (1, -1)):
        if 1 + run_length(board, r, c, dr, dc) + run_length(board, r, c, -dr, -dc) &gt;= K:
            return True
    return False

board = [list(s) for s in ['....',
                           '..XO',
                           '.XOO',
                           'XOOX']]
print(wins_at(board, 3, 0, 4))   # the X on the bottom left: a diagonal of 3, not 4
board[0][3] = 'X'
print(wins_at(board, 0, 3, 4))   # now the diagonal is complete</pre>
<p>To judge a board you were <em>given</em> (no "last move"), try every piece as a starting point. A game ends in a
<strong>draw</strong> when the board is full and nobody has a line.</p>
<pre class="try">def has_line(board, p, K):
    R, C = len(board), len(board[0])
    for r in range(R):
        for c in range(C):
            for dr, dc in ((0, 1), (1, 0), (1, 1), (1, -1)):
                k = 0
                while k &lt; K and 0 &lt;= r + k * dr &lt; R and 0 &lt;= c + k * dc &lt; C and board[r + k * dr][c + k * dc] == p:
                    k += 1
                if k == K:
                    return True
    return False

board = [list(s) for s in ['O..', 'XO.', 'XXO']]
print(has_line(board, 'X', 3), has_line(board, 'O', 3))</pre>
<div class="lc-tip">Test the win check on lines that touch the edges and corners of the board, on both diagonal
directions, and on a line that is one piece too short. Those are the cases a quick version gets wrong.</div>'''),
        dict(h='Project: the turn loop, replays and a computer player', html='''
<p>With the pieces ready, the game itself is a short loop: read a move, check it, drop it, look for a win or a
draw, switch players. Reading the moves from a list instead of from a person turns the same loop into a
<strong>replay</strong>, which is how the problems test your game.</p>
<pre class="try" data-input="4 5 3\\n2 3 3 4 4 1 4">def landing_row(board, c):
    for r in range(len(board) - 1, -1, -1):
        if board[r][c] == '.':
            return r
    return -1

def run_length(board, r, c, dr, dc):
    p, n = board[r][c], 0
    r, c = r + dr, c + dc
    while 0 &lt;= r &lt; len(board) and 0 &lt;= c &lt; len(board[0]) and board[r][c] == p:
        n += 1
        r, c = r + dr, c + dc
    return n

def wins_at(board, r, c, K):
    for dr, dc in ((0, 1), (1, 0), (1, 1), (1, -1)):
        if 1 + run_length(board, r, c, dr, dc) + run_length(board, r, c, -dr, -dc) &gt;= K:
            return True
    return False

R, C, K = map(int, input().split())
moves = list(map(int, input().split()))
board = [['.'] * C for _ in range(R)]
player = 'X'
for t in range(len(moves)):
    c = moves[t] - 1
    if c &lt; 0 or c &gt;= C or landing_row(board, c) == -1:
        print('move', t + 1, 'is illegal')
        break
    r = landing_row(board, c)
    board[r][c] = player
    if wins_at(board, r, c, K):
        print(player, 'wins on move', t + 1)
        break
    if t + 1 == R * C:
        print('draw')
        break
    player = 'O' if player == 'X' else 'X'
for row in board:
    print(' '.join(row))</pre>
<p><strong>A computer player</strong> needs nothing new, only the same functions used to <em>try</em> a move: drop a
piece, ask <code>wins_at</code>, then put the cell back to <code>'.'</code>. A simple but decent strategy:</p>
<ol>
    <li>If some move wins right now, play it.</li>
    <li>Otherwise, if the opponent could win next turn in some column, block it by playing there.</li>
    <li>Otherwise, avoid moves that let the opponent win straight after, and prefer columns near the centre (they
        belong to the most lines).</li>
</ol>
<p><strong>Perfect play on a tiny board.</strong> To know who wins when both players never make a mistake, a
function can call <em>itself</em>: "the player to move wins if some move either wins at once, or leaves the opponent
in a position where <em>they</em> lose". On a board with only a few empty cells this finishes quickly.</p>
<pre class="try">def landing_row(board, c):
    for r in range(len(board) - 1, -1, -1):
        if board[r][c] == '.':
            return r
    return -1

def line3(board, p):                  # any 3 in a row for p on this 3 x 3 board?
    L = [[(0, 0), (0, 1), (0, 2)], [(1, 0), (1, 1), (1, 2)], [(2, 0), (2, 1), (2, 2)],
         [(0, 0), (1, 0), (2, 0)], [(0, 1), (1, 1), (2, 1)], [(0, 2), (1, 2), (2, 2)],
         [(0, 0), (1, 1), (2, 2)], [(0, 2), (1, 1), (2, 0)]]
    return any(all(board[r][c] == p for r, c in line) for line in L)

def outcome(board, p):
    """+1 if p, to move, can force a win; 0 for a draw; -1 if p loses."""
    q = 'O' if p == 'X' else 'X'
    best = -2
    for c in range(3):
        r = landing_row(board, c)
        if r == -1:
            continue
        board[r][c] = p
        value = 1 if line3(board, p) else -outcome(board, q)    # the call to itself
        board[r][c] = '.'
        best = max(best, value)
    return 0 if best == -2 else best     # no move left: a draw

print(outcome([['.'] * 3 for _ in range(3)], 'X'))</pre>
<div class="lc-key">Every step of the project reuses the same few functions. When something goes wrong in the full
game, test those functions on their own with a tiny board you can check by eye: that is debugging and testing
working together.</div>'''),
    ],
)

# ── Problems ─────────────────────────────────────────────────────────────
PROBLEMS = []


def code(src):
    """Show a program inside a statement."""
    import html
    return '<pre>' + html.escape(src.strip('\n')) + '</pre>'


FIX = '<p>Find the bug, fix it and submit a correct program.</p>'

PROBLEMS += [
    # ── Level 1: debugging warm-ups ──────────────────────────────────────
    Problem(
        slug='sum-to-n', title='Sum Up to n', level=1,
        statement='<p>This program should add up all the whole numbers from 1 to <code>n</code>, but its answer is always '
                  'too small:</p>' + code('''
n = int(input())
total = 0
for i in range(1, n):
    total += i
print(total)
''') + FIX,
        input='<p>One integer <code>n</code>.</p>',
        output='<p>The sum <code>1 + 2 + … + n</code>.</p>',
        constraints='<p>1 ≤ n ≤ 10000.</p>',
        examples=[('5\n', '15\n', 'The buggy program prints 10 = 1 + 2 + 3 + 4. <code>range(1, n)</code> stops <em>before</em> '
                                  '<code>n</code>.')],
        hint='<p>Which numbers does <code>range(1, 5)</code> produce? Print <code>list(range(1, 5))</code> to see.</p>',
        solution=r'''
n = int(input())
total = 0
for i in range(1, n + 1):
    total += i
print(total)
''',
        alt=r'''
n = int(input())
print(n * (n + 1) // 2)
''',
        tests=lambda r: ['1', '2', '3', '10000', '9999'] + [str(r.randint(1, 10000)) for _ in range(4)],
    ),
    Problem(
        slug='glued-numbers', title='Numbers Stuck Together', level=1,
        statement='<p>This program should print the sum of two numbers. For <code>12</code> and <code>30</code> it prints '
                  '<code>1230</code>:</p>' + code('''
a = input()
b = input()
print(a + b)
''') + FIX,
        input='<p>Two lines, each with one integer.</p>',
        output='<p>Their sum.</p>',
        constraints='<p>Both numbers are between −1000 and 1000.</p>',
        examples=[('12\n30\n', '42\n'), ('-5\n3\n', '-2\n')],
        hint='<p>What type of value does <code>input()</code> give you? What does <code>+</code> do to two of those?</p>',
        solution=r'''
a = int(input())
b = int(input())
print(a + b)
''',
        alt=r'''
import sys
print(sum(int(t) for t in sys.stdin.read().split()))
''',
        tests=lambda r: ['0\n0', '-1000\n-1000', '1000\n-1000', '7\n0'] + [f'{r.randint(-1000, 1000)}\n{r.randint(-1000, 1000)}' for _ in range(5)],
    ),
    Problem(
        slug='count-matches', title='Count the Target', level=1,
        statement='<p>This program should count how many times the number <code>t</code> appears in a list. Python refuses to '
                  'even start it and reports a <code>SyntaxError</code> on the <code>if</code> line:</p>' + code('''
n = int(input())
nums = list(map(int, input().split()))
t = int(input())
count = 0
for x in nums:
    if x = t:
        count += 1
print(count)
''') + FIX,
        input='<p>The first line holds <code>n</code>. The second holds <code>n</code> integers. The third holds <code>t</code>.</p>',
        output='<p>How many of the <code>n</code> numbers are equal to <code>t</code>.</p>',
        constraints='<p>1 ≤ n ≤ 100; all numbers are between −20 and 20.</p>',
        examples=[('6\n3 1 3 3 2 7\n3\n', '3\n'), ('3\n1 2 3\n5\n', '0\n')],
        hint='<p>One <code>=</code> stores a value. What do you write to <em>compare</em> two values?</p>',
        solution=r'''
n = int(input())
nums = list(map(int, input().split()))
t = int(input())
count = 0
for x in nums:
    if x == t:
        count += 1
print(count)
''',
        alt=r'''
n = int(input())
nums = input().split()
t = input().strip()
print(sum(1 for x in nums if int(x) == int(t)))
''',
        tests=lambda r: [lines(1, 5, 5), lines(1, 5, -5), lines(4, '0 0 0 0', 0)] + [
            (lambda a: lines(len(a), ints(a), r.choice(a + [20 - 40 * r.randint(0, 1)])))(rl(r, r.randint(1, 100), -4, 4)) for _ in range(6)],
    ),
    Problem(
        slug='print-once', title='Say It Once', level=1,
        statement='<p>This program should print the total of some numbers and the biggest of them, once. Instead it prints a '
                  'line for every number:</p>' + code('''
n = int(input())
nums = list(map(int, input().split()))
total = 0
biggest = nums[0]
for x in nums:
    total += x
    if x > biggest:
        biggest = x
    print(total, biggest)
''') + FIX,
        input='<p>The first line holds <code>n</code>; the second holds <code>n</code> integers.</p>',
        output='<p>One line: the total and the biggest number, separated by a space.</p>',
        constraints='<p>1 ≤ n ≤ 100; every number is between −100 and 100.</p>',
        examples=[('4\n3 -1 7 2\n', '11 7\n', 'The buggy program prints <code>3 3</code>, <code>2 3</code>, <code>9 7</code>, '
                                            '<code>11 7</code>: the last line is right, but there should be only that one.')],
        hint='<p>Which block does the <code>print</code> belong to? Look at how far it is indented.</p>',
        solution=r'''
n = int(input())
nums = list(map(int, input().split()))
total = 0
biggest = nums[0]
for x in nums:
    total += x
    if x > biggest:
        biggest = x
print(total, biggest)
''',
        alt=r'''
n = int(input())
nums = list(map(int, input().split()))
print(sum(nums), max(nums))
''',
        tests=lambda r: [nl([5]), nl([-100]), nl([-3, -8, -1]), nl([4, 4, 4])] + [nl(rl(r, r.randint(1, 100), -100, 100)) for _ in range(5)],
    ),
    Problem(
        slug='countdown', title='Countdown to Launch', level=1,
        statement='<p>This program should count down from <code>n</code> to 1, one number per line, and then print '
                  '<code>Liftoff!</code>. It only ever prints <code>Liftoff!</code>:</p>' + code('''
n = int(input())
for i in range(n, 0):
    print(i)
print('Liftoff!')
''') + FIX,
        input='<p>One integer <code>n</code>.</p>',
        output='<p>The numbers <code>n, n − 1, …, 1</code>, one per line, then <code>Liftoff!</code>. When <code>n</code> is 0, '
               'only <code>Liftoff!</code>.</p>',
        constraints='<p>0 ≤ n ≤ 100.</p>',
        examples=[('3\n', '3\n2\n1\nLiftoff!\n'), ('0\n', 'Liftoff!\n')],
        hint='<p>A <code>range</code> that counts <em>down</em> needs a third number. What is it?</p>',
        solution=r'''
n = int(input())
for i in range(n, 0, -1):
    print(i)
print('Liftoff!')
''',
        alt=r'''
n = int(input())
while n > 0:
    print(n)
    n -= 1
print('Liftoff!')
''',
        tests=['1', '2', '100', '10', '57', '99', '4'],
    ),
    Problem(
        slug='seat-map', title='Booking Seats', level=1,
        statement='<p>A small cinema has <code>n</code> rows of <code>m</code> seats. This program should mark the booked seats '
                  'with <code>#</code> and the free ones with <code>.</code>, but every booking shows up in <em>every</em> row:</p>'
                  + code('''
n, m, k = map(int, input().split())
seats = [['.'] * m] * n
for _ in range(k):
    r, c = map(int, input().split())
    seats[r - 1][c - 1] = '#'
for row in seats:
    print(''.join(row))
''') + FIX,
        input='<p>The first line holds <code>n</code>, <code>m</code> and <code>k</code>. Each of the next <code>k</code> lines holds '
              'a booked seat: its row <code>r</code> and its seat number <code>c</code>, both counted from 1. The same seat may '
              'be booked more than once.</p>',
        output='<p>The seat map: <code>n</code> lines of <code>m</code> characters, no spaces.</p>',
        constraints='<p>1 ≤ n, m ≤ 20; 0 ≤ k ≤ 50.</p>',
        examples=[('3 4 2\n1 2\n3 4\n', '.#..\n....\n...#\n', 'The buggy program prints <code>.#.#</code> three times.')],
        hint='<p>How many different row lists does <code>[[\'.\'] * m] * n</code> really create? Section 3 of the tutorial '
             'has the answer.</p>',
        solution=r'''
n, m, k = map(int, input().split())
seats = [['.'] * m for _ in range(n)]
for _ in range(k):
    r, c = map(int, input().split())
    seats[r - 1][c - 1] = '#'
for row in seats:
    print(''.join(row))
''',
        alt=r'''
n, m, k = map(int, input().split())
booked = [tuple(map(int, input().split())) for _ in range(k)]
for i in range(1, n + 1):
    print(''.join('#' if (i, j) in booked else '.' for j in range(1, m + 1)))
''',
        tests=lambda r: ['1 1 0', '1 1 1\n1 1', '2 3 0', '2 2 3\n1 1\n1 1\n2 2'] + [
            (lambda n, m, k: lines(f'{n} {m} {k}', *[f'{r.randint(1, n)} {r.randint(1, m)}' for _ in range(k)]))(
                r.randint(1, 20), r.randint(1, 20), r.randint(0, 50)) for _ in range(5)],
    ),
    Problem(
        slug='remove-negatives', title='Remove the Negatives', level=1,
        statement='<p>This program should remove every negative number from a list and print what is left, in the original '
                  'order. Some negative numbers survive:</p>' + code('''
n = int(input())
a = list(map(int, input().split()))
for x in a:
    if x < 0:
        a.remove(x)
print(*a)
''') + FIX,
        input='<p>The first line holds <code>n</code>; the second holds <code>n</code> integers.</p>',
        output='<p>The numbers that are 0 or more, in their original order, separated by single spaces.</p>',
        constraints='<p>1 ≤ n ≤ 100; every number is between −50 and 50; at least one number is 0 or more.</p>',
        examples=[('6\n4 -1 -2 5 -3 -3\n', '4 5\n', 'The buggy program prints <code>4 -2 5 -3</code>: when <code>-1</code> is '
                                                  'removed, <code>-2</code> slides into its place and the loop moves on past it.')],
        hint='<p>Don\'t change the list you are looping over. Build a new one instead.</p>',
        solution=r'''
n = int(input())
a = list(map(int, input().split()))
keep = []
for x in a:
    if x >= 0:
        keep.append(x)
print(*keep)
''',
        alt=r'''
n = int(input())
a = list(map(int, input().split()))
i = 0
while i < len(a):
    if a[i] < 0:
        a.pop(i)
    else:
        i += 1
print(' '.join(map(str, a)))
''',
        tests=lambda r: [nl([0]), nl([-1, -2, -3, 7]), nl([5, -1, -1, -1, -1]), nl([1, 2, 3])] + [
            (lambda a: nl(a if max(a) >= 0 else a + [r.randint(0, 50)]))(rl(r, r.randint(1, 100), -50, 50)) for _ in range(5)],
    ),
    Problem(
        slug='coldest-day', title='The Coldest Day', level=1,
        statement='<p>This program should find the coldest temperature of the month and the day it happened (the first such day '
                  'if it happened more than once). It works in winter but not in summer:</p>' + code('''
n = int(input())
temps = list(map(int, input().split()))
coldest = 0
day = 0
for i in range(n):
    if temps[i] < coldest:
        coldest = temps[i]
        day = i + 1
print(coldest, day)
''') + FIX,
        input='<p>The first line holds <code>n</code>, the number of days. The second holds the <code>n</code> temperatures, '
              'day 1 first.</p>',
        output='<p>The lowest temperature and the first day it happened.</p>',
        constraints='<p>1 ≤ n ≤ 100; every temperature is between −50 and 50.</p>',
        examples=[('5\n12 9 15 9 20\n', '9 2\n', 'The buggy program prints <code>0 0</code>: no day was colder than its '
                                              'starting value of 0.'),
                  ('3\n-4 -7 -7\n', '-7 2\n')],
        hint='<p>Start with a value that really is one of the temperatures.</p>',
        solution=r'''
n = int(input())
temps = list(map(int, input().split()))
coldest = temps[0]
day = 1
for i in range(1, n):
    if temps[i] < coldest:
        coldest = temps[i]
        day = i + 1
print(coldest, day)
''',
        alt=r'''
n = int(input())
temps = list(map(int, input().split()))
low = min(temps)
print(low, temps.index(low) + 1)
''',
        tests=lambda r: [nl([0]), nl([50]), nl([3, 3, 3]), nl([1, 2, 0]), nl([-50, 50])] + [nl(rl(r, r.randint(1, 100), lo, lo + 30)) for lo in (-50, -20, 20, 0)],
    ),
    Problem(
        slug='twins-in-a-row', title='Twins Next to Each Other', level=1,
        statement='<p>This program should count the places where two neighbouring numbers in a list are equal. It crashes:</p>'
                  + code('''
n = int(input())
a = list(map(int, input().split()))
count = 0
for i in range(n):
    if a[i] == a[i + 1]:
        count += 1
print(count)
''') + '<p>The last line of the traceback reads <code>IndexError: list index out of range</code>.</p>' + FIX,
        input='<p>The first line holds <code>n</code>; the second holds <code>n</code> integers.</p>',
        output='<p>The number of positions where a number equals the one right after it.</p>',
        constraints='<p>1 ≤ n ≤ 100; every number is between 0 and 5.</p>',
        examples=[('7\n1 1 2 2 2 3 1\n', '3\n', 'The pairs are (1, 1), (2, 2) and (2, 2) again. The middle 2 belongs to two pairs.'),
                  ('1\n4\n', '0\n')],
        hint='<p>When <code>i</code> is the last index, what is <code>i + 1</code>? Which <code>i</code> is the last one that '
             'still has a right-hand neighbour?</p>',
        solution=r'''
n = int(input())
a = list(map(int, input().split()))
count = 0
for i in range(n - 1):
    if a[i] == a[i + 1]:
        count += 1
print(count)
''',
        alt=r'''
n = int(input())
a = list(map(int, input().split()))
print(sum(1 for x, y in zip(a, a[1:]) if x == y))
''',
        tests=lambda r: [nl([4]), nl([2, 2]), nl([1, 2]), nl([3] * 100)] + [nl(rl(r, r.randint(1, 100), 0, k)) for k in (1, 2, 5, 5, 1)],
    ),
    Problem(
        slug='class-total', title='Total of All the Scores', level=1,
        statement='<p>This program should add up the scores of a class. It always prints just the last score:</p>' + code('''
n = int(input())
for i in range(n):
    total = 0
    score = int(input())
    total += score
print(total)
''') + FIX,
        input='<p>The first line holds <code>n</code>. Each of the next <code>n</code> lines holds one score.</p>',
        output='<p>The total of all the scores.</p>',
        constraints='<p>1 ≤ n ≤ 100; every score is between 0 and 100.</p>',
        examples=[('3\n50\n20\n30\n', '100\n', 'The buggy program prints 30.')],
        hint='<p>How many times does the line <code>total = 0</code> run?</p>',
        solution=r'''
n = int(input())
total = 0
for i in range(n):
    score = int(input())
    total += score
print(total)
''',
        alt=r'''
import sys
d = list(map(int, sys.stdin.read().split()))
print(sum(d[1:]))
''',
        tests=lambda r: [lines(1, 0), lines(1, 100), lines(2, 0, 0)] + [(lambda a: lines(len(a), *a))(rl(r, r.randint(1, 100), 0, 100)) for _ in range(6)],
    ),
    Problem(
        slug='vowel-count', title='Counting Vowels', level=1,
        statement='<p>This program should count the vowels (<code>a</code>, <code>e</code>, <code>i</code>, <code>o</code>, '
                  '<code>u</code>) in a line of text. For <code>hello world</code> it prints 11:</p>' + code('''
s = input()
count = 0
for ch in s:
    if ch == 'a' or 'e' or 'i' or 'o' or 'u':
        count += 1
print(count)
''') + FIX,
        input='<p>One line of lowercase letters and spaces.</p>',
        output='<p>The number of vowels in it.</p>',
        constraints='<p>The line has 1 to 200 characters.</p>',
        examples=[('hello world\n', '3\n')],
        hint='<p>Python reads <code>ch == \'a\' or \'e\'</code> as <code>(ch == \'a\') or \'e\'</code>. Is <code>\'e\'</code> '
             'true or false?</p>',
        solution=r'''
s = input()
count = 0
for ch in s:
    if ch in 'aeiou':
        count += 1
print(count)
''',
        alt=r'''
s = input()
print(sum(s.count(v) for v in 'aeiou'))
''',
        tests=lambda r: ['a', 'z', 'rhythm', 'aeiou', 'queue', 'a e i o u', ' b '] + [
            ''.join(r.choice('abcdefghijklmnopqrstuvwxyz    ') for _ in range(r.randint(1, 200))).strip() or 'q' for _ in range(4)],
    ),
    Problem(
        slug='score-keeper', title='The Score That Never Changes', level=1,
        statement='<p>In a game your score starts at 0. After each round some points are added (or taken away, if negative), '
                  'but the score can never go above 100 or below 0. This program always prints 0:</p>' + code('''
def add_points(score, points):
    score = score + points
    if score > 100:
        score = 100
    if score < 0:
        score = 0

score = 0
n = int(input())
for _ in range(n):
    p = int(input())
    add_points(score, p)
print(score)
''') + FIX + '<p>Keep the function: make it give its answer back.</p>',
        input='<p>The first line holds <code>n</code>. Each of the next <code>n</code> lines holds the points of one round.</p>',
        output='<p>The final score.</p>',
        constraints='<p>1 ≤ n ≤ 100; every number of points is between −50 and 50.</p>',
        examples=[('4\n30\n50\n40\n-20\n', '80\n', '30, then 80, then 120 which is capped at 100, then 80.')],
        hint='<p>The <code>score</code> inside the function is its own variable. Use <code>return</code>, and store what '
             'comes back.</p>',
        solution=r'''
def add_points(score, points):
    score = score + points
    if score > 100:
        score = 100
    if score < 0:
        score = 0
    return score

score = 0
n = int(input())
for _ in range(n):
    p = int(input())
    score = add_points(score, p)
print(score)
''',
        alt=r'''
n = int(input())
s = 0
for _ in range(n):
    s = max(0, min(100, s + int(input())))
print(s)
''',
        tests=lambda r: [lines(1, -50), lines(1, 50), lines(3, 50, 50, 50), lines(3, 50, 50, -1), lines(2, -10, 5)] + [
            (lambda a: lines(len(a), *a))(rl(r, r.randint(1, 100), -50, 50)) for _ in range(4)],
    ),
    Problem(
        slug='longest-word', title='The Longest Word', level=1,
        statement='<p>This program should print the longest word in a sentence (the first one, if several are equally long). '
                  'It prints a word and then crashes with '
                  '<code>TypeError: object of type \'NoneType\' has no len()</code>:</p>' + code('''
def longer(a, b):
    if len(b) > len(a):
        print(b)
    else:
        print(a)

words = input().split()
best = words[0]
for w in words[1:]:
    best = longer(best, w)
print(best)
''') + FIX,
        input='<p>One line of lowercase words separated by single spaces.</p>',
        output='<p>The longest word. If there is a tie, the one that comes first.</p>',
        constraints='<p>1 to 50 words, each 1 to 20 letters long.</p>',
        examples=[('the elephant is enormous\n', 'elephant\n', '"elephant" and "enormous" both have 8 letters; "elephant" comes first.')],
        hint='<p><code>None</code> is what a function gives back when it never says <code>return</code>. Which value '
             'does <code>best</code> hold after the first call?</p>',
        solution=r'''
def longer(a, b):
    if len(b) > len(a):
        return b
    else:
        return a

words = input().split()
best = words[0]
for w in words[1:]:
    best = longer(best, w)
print(best)
''',
        alt=r'''
words = input().split()
m = max(len(w) for w in words)
for w in words:
    if len(w) == m:
        print(w)
        break
''',
        tests=lambda r: ['a', 'hi there', 'ab cd ef', 'a bb ccc bb a', 'zzzzzzzzzzzzzzzzzzzz y'] + [
            ' '.join(''.join(r.choice('abcdefghijklmnop') for _ in range(r.randint(1, 12))) for _ in range(r.randint(1, 50))) for _ in range(4)],
    ),
    Problem(
        slug='grade-order', title='Grades in the Wrong Order', level=1,
        statement='<p>A score of 90 or more gets an <code>A</code>, 70 to 89 a <code>B</code>, 50 to 69 a <code>C</code>, and '
                  'anything below 50 an <code>F</code>. This program never gives an <code>A</code> or a <code>B</code>:</p>'
                  + code('''
n = int(input())
for _ in range(n):
    s = int(input())
    if s >= 50:
        print('C')
    elif s >= 70:
        print('B')
    elif s >= 90:
        print('A')
    else:
        print('F')
''') + FIX,
        input='<p>The first line holds <code>n</code>. Each of the next <code>n</code> lines holds a score.</p>',
        output='<p>One letter for each score, one per line.</p>',
        constraints='<p>1 ≤ n ≤ 100; every score is between 0 and 100.</p>',
        examples=[('4\n95\n72\n50\n12\n', 'A\nB\nC\nF\n')],
        hint='<p>Trace the score 95 by hand. Which test does it pass first? Once one branch of an <code>if/elif</code> runs, '
             'the others are skipped.</p>',
        solution=r'''
n = int(input())
for _ in range(n):
    s = int(input())
    if s >= 90:
        print('A')
    elif s >= 70:
        print('B')
    elif s >= 50:
        print('C')
    else:
        print('F')
''',
        alt=r'''
n = int(input())
for _ in range(n):
    s = int(input())
    g = 'F'
    if 50 <= s < 70:
        g = 'C'
    if 70 <= s < 90:
        g = 'B'
    if s >= 90:
        g = 'A'
    print(g)
''',
        tests=lambda r: [lines(8, 0, 49, 50, 69, 70, 89, 90, 100), lines(1, 100), lines(1, 0)] + [
            (lambda a: lines(len(a), *a))(rl(r, r.randint(1, 100), 0, 100)) for _ in range(5)],
    ),
    Problem(
        slug='sorted-copy', title='Before and After', level=1,
        statement='<p>This program should print a list as it was given, then the same numbers sorted. Both lines come out '
                  'sorted:</p>' + code('''
n = int(input())
a = list(map(int, input().split()))
b = a
b.sort()
print(*a)
print(*b)
''') + FIX,
        input='<p>The first line holds <code>n</code>; the second holds <code>n</code> integers.</p>',
        output='<p>Two lines: the numbers in their original order, then in increasing order.</p>',
        constraints='<p>1 ≤ n ≤ 100; every number is between −1000 and 1000.</p>',
        examples=[('5\n3 1 2 5 4\n', '3 1 2 5 4\n1 2 3 4 5\n')],
        hint='<p><code>b = a</code> does not copy a list: it gives the <em>same</em> list a second name.</p>',
        solution=r'''
n = int(input())
a = list(map(int, input().split()))
b = a[:]
b.sort()
print(*a)
print(*b)
''',
        alt=r'''
n = int(input())
a = list(map(int, input().split()))
print(' '.join(map(str, a)))
print(' '.join(map(str, sorted(a))))
''',
        tests=lambda r: [nl([7]), nl([1, 2, 3]), nl([3, 2, 1]), nl([5, 5, -5])] + [nl(rl(r, r.randint(1, 100), -1000, 1000)) for _ in range(5)],
    ),
]


STEP = {'U': (-1, 0), 'D': (1, 0), 'L': (0, -1), 'R': (0, 1)}


def room_case(r, n, m, k, wall=0.2):
    g = [['#' if r.random() < wall else '.' for _ in range(m)] for _ in range(n)]
    i, j = r.randrange(n), r.randrange(m)
    g[i][j] = 'R'
    return lines(f'{n} {m}', *[''.join(row) for row in g], ''.join(r.choice('UDLR') for _ in range(k)))


def race_case(r, N, p, j, q, win_bias=False):
    starts = r.sample(range(2, N), min(j, N - 2))
    ends_pool = [x for x in range(1, N + 1) if x not in starts]
    jumps = [(a, r.choice([e for e in ends_pool if e != a])) for a in starts]
    rolls = rl(r, q, 1, 6)
    return lines(f'{N} {p}', len(jumps), *[f'{a} {b}' for a, b in jumps], q, ints(rolls))


def snake_input(r, n, m, steps, maxf=30, extra=3):
    start = (r.randint(1, n), r.randint(1, m))
    snake = [start]
    foods = []

    def new_food():
        if len(foods) >= maxf:
            return None
        free = [(i, j) for i in range(1, n + 1) for j in range(1, m + 1) if (i, j) not in snake]
        if not free:
            return None
        f = r.choice(free)
        foods.append(f)
        return f

    food = new_food()
    cmds = []
    for _ in range(steps):
        h = snake[0]
        if food and r.random() < 0.6:
            opts = [d for d, (di, dj) in STEP.items()
                    if abs(h[0] + di - food[0]) + abs(h[1] + dj - food[1]) < abs(h[0] - food[0]) + abs(h[1] - food[1])]
            d = r.choice(opts)
        else:
            d = r.choice('UDLR')
        cmds.append(d)
        di, dj = STEP[d]
        nh = (h[0] + di, h[1] + dj)
        if not (1 <= nh[0] <= n and 1 <= nh[1] <= m):
            break
        if nh == food:
            snake.insert(0, nh)
            food = new_food()
            continue
        snake.pop()
        if nh in snake:
            break
        snake.insert(0, nh)
    cmds += [r.choice('UDLR') for _ in range(extra)]
    return lines(f'{n} {m}', f'{start[0]} {start[1]}', len(foods), *[f'{a} {b}' for a, b in foods], ''.join(cmds))


PROBLEMS += [
    # ── Level 2: simulations ─────────────────────────────────────────────
    Problem(
        slug='robot-walk', title='Robot Walk', level=2,
        statement='<p>A robot stands at the point <code>(0, 0)</code> of an endless flat floor. It follows a string of commands: '
                  '<code>U</code> moves it one step up (<code>y</code> grows by 1), <code>D</code> one step down, <code>R</code> one '
                  'step right (<code>x</code> grows by 1) and <code>L</code> one step left.</p>'
                  '<p>Where does it end up? And what is the greatest distance from the start it ever reached? Here the distance of '
                  '<code>(x, y)</code> from the start is <code>|x| + |y|</code>, the number of steps along the grid.</p>',
        input='<p>One line of commands.</p>',
        output='<p>Two lines: the final <code>x</code> and <code>y</code>, then the greatest distance reached.</p>',
        constraints='<p>The line has 1 to 1000 commands, each one of <code>U D L R</code>.</p>',
        examples=[('RRUL\n', '1 1\n3\n', 'The robot visits (1, 0), (2, 0), (2, 1), (1, 1). The farthest is (2, 1), at distance 3.'),
                  ('UUDDLL\n', '-2 0\n2\n')],
        hint='<p>State: <code>x</code>, <code>y</code> and the best distance so far. After every single step, update the best.</p>',
        solution=r'''
cmds = input().strip()
x = y = 0
far = 0
for ch in cmds:
    if ch == 'U':
        y += 1
    elif ch == 'D':
        y -= 1
    elif ch == 'R':
        x += 1
    else:
        x -= 1
    far = max(far, abs(x) + abs(y))
print(x, y)
print(far)
''',
        alt=r'''
s = input().strip()
xs, ys = [0], [0]
for ch in s:
    xs.append(xs[-1] + (ch == 'R') - (ch == 'L'))
    ys.append(ys[-1] + (ch == 'U') - (ch == 'D'))
print(xs[-1], ys[-1])
print(max(abs(a) + abs(b) for a, b in zip(xs, ys)))
''',
        tests=lambda r: ['U', 'L', 'UD', 'RRRRLLLL', 'R' * 1000] + [''.join(r.choice('UDLR') for _ in range(r.randint(1, 1000))) for _ in range(4)],
    ),
    Problem(
        slug='robot-room', title='Robot in a Room', level=2,
        statement='<p>A cleaning robot <code>R</code> moves around a room drawn as a grid. <code>#</code> is furniture and '
                  '<code>.</code> is free floor. It follows a string of commands: <code>U</code> (up), <code>D</code> (down), '
                  '<code>L</code> (left) and <code>R</code> (right), one cell each.</p>'
                  '<p>If a command would take it into furniture or out of the room, the robot <em>bumps</em>: it stays where it is '
                  'and goes on with the next command. Find where it finishes and how many times it bumped.</p>',
        input='<p>The first line holds <code>n</code> and <code>m</code>. Each of the next <code>n</code> lines holds <code>m</code> '
              'characters: <code>.</code>, <code>#</code> or the robot\'s start <code>R</code> (exactly once; that cell is free floor). '
              'The last line holds the commands.</p>',
        output='<p>Two lines: the final row and column (counted from 1), then <code>bumps</code> and the number of bumps.</p>',
        constraints='<p>1 ≤ n, m ≤ 20; 1 to 500 commands.</p>',
        examples=[('3 4\nR..#\n.#..\n....\nRRRDDLLU\n', '2 1\nbumps 1\n',
                   'The third <code>R</code> would hit the <code>#</code> in the top right corner. Everything else moves.')],
        hint='<p>Find the <code>R</code> first. For each command work out the cell it <em>wants</em> to go to, then check: inside '
             'the room <em>and</em> not furniture? Only then move.</p>',
        solution=r'''
def step(ch):
    if ch == 'U':
        return -1, 0
    if ch == 'D':
        return 1, 0
    if ch == 'L':
        return 0, -1
    return 0, 1

n, m = map(int, input().split())
grid = [input() for _ in range(n)]
cmds = input().strip()
for i in range(n):
    for j in range(m):
        if grid[i][j] == 'R':
            r, c = i, j
bumps = 0
for ch in cmds:
    dr, dc = step(ch)
    nr, nc = r + dr, c + dc
    if 0 <= nr < n and 0 <= nc < m and grid[nr][nc] != '#':
        r, c = nr, nc
    else:
        bumps += 1
print(r + 1, c + 1)
print('bumps', bumps)
''',
        alt=r'''
n, m = map(int, input().split())
g = ['#' * (m + 2)] + ['#' + input() + '#' for _ in range(n)] + ['#' * (m + 2)]
cmds = input().strip()
pos = [(i, row.index('R')) for i, row in enumerate(g) if 'R' in row][0]
dr, dc = [-1, 1, 0, 0], [0, 0, -1, 1]
b = 0
for ch in cmds:
    k = 'UDLR'.index(ch)
    nxt = (pos[0] + dr[k], pos[1] + dc[k])
    if g[nxt[0]][nxt[1]] == '#':
        b += 1
    else:
        pos = nxt
print(pos[0], pos[1])
print('bumps', b)
''',
        tests=lambda r: [lines('1 1', 'R', 'UDLR'), lines('1 3', 'R.#', 'RRRLLL'), lines('3 1', '.', 'R', '#', 'UUDDD')] + [
            room_case(r, r.randint(1, 20), r.randint(1, 20), r.randint(1, 500)) for _ in range(6)],
    ),
    Problem(
        slug='dice-race', title='Dice Race', level=2,
        statement='<p>A race board has squares numbered 1 to <code>N</code>. Every player starts on square 1. Players take turns in '
                  'order (player 1, player 2, …, player <code>p</code>, then player 1 again), and on each turn the next die roll from '
                  'the input moves the player forward that many squares, with two special rules:</p>'
                  '<ul><li><strong>Exact finish.</strong> If the roll would take the player past square <code>N</code>, they stay '
                  'where they are.</li>'
                  '<li><strong>Jumps.</strong> Some squares start a jump (a ladder up or a slide down). A player who lands on one is '
                  'moved straight to the end of that jump. A jump never ends on the start of another jump.</li></ul>'
                  '<p>The first player to reach square <code>N</code> wins and the race stops (any remaining rolls are not used). '
                  'Who wins, and after how many rolls?</p>',
        input='<p>The first line holds <code>N</code> and <code>p</code>. The next line holds <code>j</code>, the number of jumps, '
              'and each of the next <code>j</code> lines holds a jump <code>a b</code>: landing on square <code>a</code> takes '
              'you to square <code>b</code>. Then a line with <code>q</code>, and a line with the <code>q</code> rolls.</p>',
        output='<p><code>Player i wins after t rolls</code>, where <code>t</code> counts all rolls used by all players. If nobody '
               'has won when the rolls run out, print <code>No winner</code> and, on the next line, the square of every player '
               '(player 1 first).</p>',
        constraints='<p>10 ≤ N ≤ 100; 2 ≤ p ≤ 4; 0 ≤ j ≤ 10; 2 ≤ a ≤ N − 1; 1 ≤ b ≤ N; a ≠ b; no two jumps start on the same '
                    'square; 1 ≤ q ≤ 300; every roll is from 1 to 6.</p>',
        examples=[('10 2\n2\n3 8\n9 2\n7\n2 1 4 5 1 3 6\n', 'Player 2 wins after 6 rolls\n',
                   'P1 rolls 2: square 3, which jumps to 8. P2 rolls 1: square 2. P1 rolls 4: 12 is past 10, so P1 stays on 8. '
                   'P2 rolls 5: square 7. P1 rolls 1: square 9, which slides down to 2. P2 rolls 3: square 10, a win on roll 6.'),
                  ('12 3\n0\n3\n6 6 6\n', 'No winner\n7 7 7\n')],
        hint='<p>A list <code>jump</code> of length <code>N + 1</code> where <code>jump[s]</code> is where you end up after landing '
             'on <code>s</code> (that is <code>s</code> itself, unless a jump starts there) turns both rules into one line.</p>',
        solution=r'''
N, p = map(int, input().split())
j = int(input())
jump = list(range(N + 1))
for _ in range(j):
    a, b = map(int, input().split())
    jump[a] = b
q = int(input())
rolls = list(map(int, input().split()))
pos = [1] * p
player = 0
winner = -1
for t in range(q):
    if pos[player] + rolls[t] <= N:
        pos[player] = jump[pos[player] + rolls[t]]
    if pos[player] == N:
        winner = player
        print('Player', player + 1, 'wins after', t + 1, 'rolls')
        break
    player = (player + 1) % p
if winner == -1:
    print('No winner')
    print(*pos)
''',
        alt=r'''
import sys
d = list(map(int, sys.stdin.read().split()))
N, p, j = d[0], d[1], d[2]
pairs = [(d[3 + 2 * k], d[4 + 2 * k]) for k in range(j)]
q = d[3 + 2 * j]
rolls = d[4 + 2 * j:4 + 2 * j + q]
pos = [1] * p
t = 0
done = False
while t < q and not done:
    who = t % p
    to = pos[who] + rolls[t]
    if to <= N:
        for a, b in pairs:
            if a == to:
                to = b
                break
        pos[who] = to
    t += 1
    if pos[who] == N:
        print(f'Player {who + 1} wins after {t} rolls')
        done = True
if not done:
    print('No winner')
    print(' '.join(map(str, pos)))
''',
        tests=lambda r: [lines('10 2', 0, 1, 6), lines('10 2', 1, '7 10', 2, '6 6'), lines('10 3', 1, '4 1', 4, '3 3 3 6'),
                         lines('10 2', 0, 6, '4 4 4 1 6 6')] + [
            race_case(r, r.randint(10, 100), r.randint(2, 4), r.randint(0, 10), r.randint(1, 300)) for _ in range(6)],
    ),
    Problem(
        slug='elevator', title='The Elevator', level=2,
        statement='<p>An elevator starts on floor 0. It receives a list of requested floors and visits them in that order. '
                  'Find how many floors it travels in total, and how many times it <em>changes direction</em> (from going up '
                  'to going down, or the other way round).</p>'
                  '<p>A request for the floor it is already on costs nothing and does not count as a move in any direction.</p>',
        input='<p>The first line holds <code>n</code>; the second holds the <code>n</code> requested floors.</p>',
        output='<p>One line: the total number of floors travelled and the number of direction changes.</p>',
        constraints='<p>1 ≤ n ≤ 100; every floor is between 0 and 50.</p>',
        examples=[('5\n3 3 1 4 0\n', '12 3\n', 'Up 3 floors, stay, down 2 (change 1), up 3 (change 2), down 4 (change 3).'),
                  ('3\n2 5 9\n', '9 0\n')],
        hint='<p>Remember the direction of the last real move (+1 up, −1 down, 0 for "not moved yet"). The very first move is '
             'not a change.</p>',
        solution=r'''
n = int(input())
floors = list(map(int, input().split()))
at = 0
last = 0
dist = 0
turns = 0
for f in floors:
    if f == at:
        continue
    if f > at:
        d = 1
    else:
        d = -1
    if last != 0 and d != last:
        turns += 1
    last = d
    dist += abs(f - at)
    at = f
print(dist, turns)
''',
        alt=r'''
n = int(input())
path = [0]
for f in map(int, input().split()):
    if f != path[-1]:
        path.append(f)
dist = sum(abs(path[i + 1] - path[i]) for i in range(len(path) - 1))
turns = 0
for i in range(1, len(path) - 1):
    if (path[i] - path[i - 1]) * (path[i + 1] - path[i]) < 0:
        turns += 1
print(dist, turns)
''',
        explanation='<p>The trap is a repeated floor: <code>3 3 1</code> must count as up, then down, one change. A solution that '
                    'compares each request only with the one just before it sees "no move" in between and loses track. Remembering '
                    'the last <em>real</em> direction avoids that.</p>',
        tests=lambda r: [nl([0]), nl([5]), nl([0, 0, 0]), nl([4, 4, 2, 2, 6]), nl([50, 0, 50, 0])] + [
            nl(rl(r, r.randint(1, 100), 0, hi)) for hi in (3, 10, 50, 50)],
    ),
    Problem(
        slug='shop-queue', title='Queue at the Shop', level=2,
        statement='<p>A shop has one cashier. Customers arrive one after another and are served in the order they arrive. The '
                  'cashier starts serving a customer as soon as both the customer has arrived and the previous customer is '
                  'finished. Serving customer <code>i</code> takes <code>d<sub>i</sub></code> minutes.</p>'
                  '<p>Print the time each customer leaves, and the longest time anybody waited in the queue (from arriving to the '
                  'moment the cashier starts on them).</p>',
        input='<p>The first line holds <code>n</code>. Each of the next <code>n</code> lines holds a customer\'s arrival time '
              '<code>a</code> and service time <code>d</code>. Arrival times never decrease.</p>',
        output='<p><code>n</code> lines with the leaving times, then a line <code>longest wait w</code>.</p>',
        constraints='<p>1 ≤ n ≤ 100; 0 ≤ a ≤ 1000; 1 ≤ d ≤ 30.</p>',
        examples=[('3\n0 5\n2 3\n10 1\n', '5\n8\n11\nlongest wait 3\n',
                   'Customer 2 arrives at 2 but waits until 5. Customer 3 arrives at 10 to an idle cashier.')],
        hint='<p>State: the time the cashier becomes free. Each customer starts at <code>max(arrival, free)</code>.</p>',
        solution=r'''
n = int(input())
free = 0
longest = 0
for _ in range(n):
    a, d = map(int, input().split())
    start = max(a, free)
    longest = max(longest, start - a)
    free = start + d
    print(free)
print('longest wait', longest)
''',
        alt=r'''
n = int(input())
cs = [tuple(map(int, input().split())) for _ in range(n)]
ends = []
waits = []
for i, (a, d) in enumerate(cs):
    s = a if i == 0 or ends[-1] <= a else ends[-1]
    waits.append(s - a)
    ends.append(s + d)
print('\n'.join(map(str, ends)))
print(f'longest wait {max(waits)}')
''',
        tests=lambda r: [lines(1, '0 1'), lines(1, '1000 30'), lines(3, '5 2', '5 2', '5 2'), lines(2, '0 3', '3 3')] + [
            (lambda n, step: lines(n, *[f'{t} {r.randint(1, 30)}' for t in sorted(rl(r, n, 0, min(1000, n * step)))]))(
                r.randint(1, 100), s) for s in (2, 5, 10, 20, 30)],
    ),
    Problem(
        slug='bank-account', title='Pocket Money Bank', level=2,
        statement='<p>Write a tiny bank for pocket money. The balance starts at 0 and the bank understands four commands:</p>'
                  '<ul><li><code>DEPOSIT x</code>: add <code>x</code>.</li>'
                  '<li><code>WITHDRAW x</code>: take out <code>x</code>, but only if the balance is at least <code>x</code>. '
                  'Otherwise print <code>NOT ENOUGH</code> and change nothing.</li>'
                  '<li><code>INTEREST p</code>: add <code>p</code> percent of the balance, rounded down to a whole number.</li>'
                  '<li><code>BALANCE</code>: print the balance.</li></ul>'
                  '<p>Try writing one small function per command.</p>',
        input='<p>The first line holds <code>q</code>. Each of the next <code>q</code> lines holds one command.</p>',
        output='<p>One line for every <code>BALANCE</code> and every refused <code>WITHDRAW</code>.</p>',
        constraints='<p>1 ≤ q ≤ 100; 1 ≤ x ≤ 1000; 1 ≤ p ≤ 20.</p>',
        examples=[('7\nDEPOSIT 50\nWITHDRAW 80\nBALANCE\nINTEREST 10\nBALANCE\nWITHDRAW 55\nBALANCE\n', 'NOT ENOUGH\n50\n55\n0\n'),
                  ('3\nDEPOSIT 15\nINTEREST 10\nBALANCE\n', '16\n', '10% of 15 is 1.5, rounded down to 1.')],
        hint='<p><code>p</code> percent of <code>b</code>, rounded down, is <code>b * p // 100</code>. Each function can take the '
             'balance and return the new one.</p>',
        solution=r'''
def deposit(balance, x):
    return balance + x

def withdraw(balance, x):
    if x > balance:
        print('NOT ENOUGH')
        return balance
    return balance - x

def interest(balance, p):
    return balance + balance * p // 100

balance = 0
q = int(input())
for _ in range(q):
    parts = input().split()
    if parts[0] == 'DEPOSIT':
        balance = deposit(balance, int(parts[1]))
    elif parts[0] == 'WITHDRAW':
        balance = withdraw(balance, int(parts[1]))
    elif parts[0] == 'INTEREST':
        balance = interest(balance, int(parts[1]))
    else:
        print(balance)
''',
        alt=r'''
b = 0
out = []
for _ in range(int(input())):
    cmd, *rest = input().split()
    v = int(rest[0]) if rest else 0
    if cmd == 'DEPOSIT':
        b += v
    elif cmd == 'WITHDRAW':
        if v <= b:
            b -= v
        else:
            out.append('NOT ENOUGH')
    elif cmd == 'INTEREST':
        b = (b * (100 + v)) // 100
    else:
        out.append(str(b))
print('\n'.join(out))
''',
        tests=lambda r: [lines(1, 'BALANCE'), lines(2, 'WITHDRAW 1', 'BALANCE'), lines(3, 'DEPOSIT 5', 'WITHDRAW 5', 'BALANCE'),
                         lines(3, 'DEPOSIT 9', 'INTEREST 10', 'BALANCE')] + [
            (lambda q: lines(q, *[r.choice([f'DEPOSIT {r.randint(1, 1000)}', f'WITHDRAW {r.randint(1, 1000)}', f'INTEREST {r.randint(1, 20)}',
                                            'BALANCE', 'BALANCE']) for _ in range(q)]))(r.randint(1, 100)) for _ in range(5)],
    ),
    Problem(
        slug='traffic-light', title='Traffic Light', level=2,
        statement='<p>A traffic light turns green at second 0. It stays green for <code>g</code> seconds, then yellow for '
                  '<code>y</code> seconds, then red for <code>r</code> seconds, and then the cycle starts again with green. '
                  'What colour is it at each of the given moments?</p>'
                  '<p>At the exact second a colour ends, the next colour is already showing: with <code>g = 5</code> the light is '
                  'green at seconds 0, 1, 2, 3, 4 and yellow at second 5.</p>',
        input='<p>The first line holds <code>g</code>, <code>y</code> and <code>r</code>. The next line holds <code>q</code>, and '
              'each of the last <code>q</code> lines holds a moment <code>t</code> in seconds.</p>',
        output='<p>For each moment, <code>GREEN</code>, <code>YELLOW</code> or <code>RED</code> on its own line.</p>',
        constraints='<p>1 ≤ g, y, r ≤ 60; 1 ≤ q ≤ 100; 0 ≤ t ≤ 10<sup>9</sup>.</p>',
        examples=[('5 2 3\n5\n0\n4\n5\n7\n12\n', 'GREEN\nGREEN\nYELLOW\nRED\nGREEN\n',
                   'The cycle is 10 seconds long. Second 7 is the first red second, and second 12 is like second 2.')],
        hint='<p>The light repeats every <code>g + y + r</code> seconds, so only <code>t % (g + y + r)</code> matters. '
             'Test the edges: exactly <code>g</code>, exactly <code>g + y</code>.</p>',
        solution=r'''
def colour(t, g, y, r):
    t = t % (g + y + r)
    if t < g:
        return 'GREEN'
    if t < g + y:
        return 'YELLOW'
    return 'RED'

g, y, r = map(int, input().split())
q = int(input())
for _ in range(q):
    print(colour(int(input()), g, y, r))
''',
        alt=r'''
g, y, r = map(int, input().split())
cycle = ['GREEN'] * g + ['YELLOW'] * y + ['RED'] * r
for _ in range(int(input())):
    print(cycle[int(input()) % len(cycle)])
''',
        tests=lambda r: [lines('1 1 1', 6, 0, 1, 2, 3, 4, 5), lines('5 2 3', 4, 9, 10, 6, 1000000000), lines('60 60 60', 3, 59, 119, 179)] + [
            (lambda g, y, rr: lines(f'{g} {y} {rr}', 30, *[r.choice([r.randint(0, 200), r.randint(0, 10 ** 9), k * (g + y + rr) + r.choice([0, g - 1, g, g + y - 1, g + y])])
                                                          for k in range(30)]))(r.randint(1, 60), r.randint(1, 60), r.randint(1, 60)) for _ in range(5)],
    ),
    Problem(
        slug='parking-lot', title='Parking Lot', level=2,
        statement='<p>A parking lot has <code>n</code> spaces numbered 1 to <code>n</code>. Cars arrive and leave:</p>'
                  '<ul><li><code>IN plate</code>: the car takes the free space with the <em>smallest</em> number and you print '
                  '<code>plate parks in k</code>. If every space is taken, print <code>plate turned away</code>.</li>'
                  '<li><code>OUT plate</code>: the car leaves and its space becomes free. Print <code>plate leaves k</code>.</li></ul>'
                  '<p>At the end, print the lot: for every space the plate of the car in it, or <code>-</code> if it is empty.</p>',
        input='<p>The first line holds <code>n</code> and <code>q</code>. Each of the next <code>q</code> lines holds an event. '
              '<code>OUT</code> only happens for a car that is parked; <code>IN</code> never happens for a car that is already parked '
              '(but a car that was turned away may try again).</p>',
        output='<p>One line per event, then one line with <code>n</code> entries separated by single spaces.</p>',
        constraints='<p>1 ≤ n ≤ 20; 1 ≤ q ≤ 100; plates are 1 to 8 capital letters and digits.</p>',
        examples=[('2 5\nIN AB12\nIN CD34\nIN EF56\nOUT AB12\nIN EF56\n',
                   'AB12 parks in 1\nCD34 parks in 2\nEF56 turned away\nAB12 leaves 1\nEF56 parks in 1\nEF56 CD34\n')],
        hint='<p>A list of <code>n</code> strings, <code>\'-\'</code> for empty. <code>.index(\'-\')</code> finds the smallest free '
             'space, <code>.index(plate)</code> finds a car.</p>',
        solution=r'''
n, q = map(int, input().split())
lot = ['-'] * n
for _ in range(q):
    kind, plate = input().split()
    if kind == 'IN':
        if '-' in lot:
            k = lot.index('-')
            lot[k] = plate
            print(plate, 'parks in', k + 1)
        else:
            print(plate, 'turned away')
    else:
        k = lot.index(plate)
        lot[k] = '-'
        print(plate, 'leaves', k + 1)
print(*lot)
''',
        alt=r'''
n, q = map(int, input().split())
spot = []
lot = [''] * (n + 1)
for _ in range(q):
    kind, plate = input().split()
    if kind == 'IN':
        k = next((i for i in range(1, n + 1) if lot[i] == ''), 0)
        if k:
            lot[k] = plate
            print(f'{plate} parks in {k}')
        else:
            print(f'{plate} turned away')
    else:
        for i in range(1, n + 1):
            if lot[i] == plate:
                lot[i] = ''
                print(f'{plate} leaves {i}')
print(' '.join(x or '-' for x in lot[1:]))
''',
        tests=lambda r: [lines('1 1', 'IN A'), lines('1 3', 'IN A', 'IN B', 'OUT A'), lines('3 4', 'IN A', 'IN B', 'OUT A', 'IN C')] + [
            parking_case(r, r.randint(1, 20), r.randint(1, 100)) for _ in range(6)],
    ),
]


def parking_case(r, n, q):
    parked, evs = [], []
    names = [''.join(r.choice('ABCDEFGHJKLMNPRSTUVWXYZ0123456789') for _ in range(r.randint(1, 8))) for _ in range(40)]
    names = list(dict.fromkeys(names))
    for _ in range(q):
        if parked and r.random() < 0.4:
            p = r.choice(parked)
            parked.remove(p)
            evs.append(f'OUT {p}')
        else:
            p = r.choice([x for x in names if x not in parked])
            evs.append(f'IN {p}')
            if len(parked) < n:
                parked.append(p)
    return lines(f'{n} {q}', *evs)


def ball_case(r):
    n, m = r.randint(2, 50), r.randint(2, 50)
    return lines(f'{n} {m}', f'{r.randint(1, n)} {r.randint(1, m)} {r.choice("UD")}{r.choice("LR")}', r.randint(0, 10000))


PROBLEMS += [
    Problem(
        slug='vending-machine', title='Vending Machine Change', level=2,
        statement='<p>A vending machine takes coins of 1, 2, 5, 10, 20 and 50 cents and gives change in the same coins (it never '
                  'runs out). For each customer you know the price and the coins they put in:</p>'
                  '<ul><li>If they paid too little, print <code>NEED x MORE</code>.</li>'
                  '<li>If they paid exactly, print <code>NO CHANGE</code>.</li>'
                  '<li>Otherwise print the change coins, biggest first, using as few coins as possible.</li></ul>'
                  '<p>For these coins, "take the biggest coin that still fits, again and again" always uses the fewest coins.</p>',
        input='<p>The first line holds <code>q</code>. Each of the next <code>q</code> lines holds a price followed by the coins '
              'the customer inserted (at least one).</p>',
        output='<p>One line per customer.</p>',
        constraints='<p>1 ≤ q ≤ 50; 1 ≤ price ≤ 200; at most 20 coins per customer, each 1, 2, 5, 10, 20 or 50.</p>',
        examples=[('4\n35 20 20\n12 5 5 2\n40 10 10\n7 50\n', '5\nNO CHANGE\nNEED 20 MORE\n20 20 2 1\n')],
        hint='<p>A function <code>change(amount)</code> that walks the coins <code>[50, 20, 10, 5, 2, 1]</code> and, while the '
             'coin fits, takes it.</p>',
        solution=r'''
def change(amount):
    coins = []
    for c in [50, 20, 10, 5, 2, 1]:
        while amount >= c:
            coins.append(c)
            amount -= c
    return coins

q = int(input())
for _ in range(q):
    nums = list(map(int, input().split()))
    price = nums[0]
    paid = sum(nums[1:])
    if paid < price:
        print('NEED', price - paid, 'MORE')
    elif paid == price:
        print('NO CHANGE')
    else:
        print(*change(paid - price))
''',
        alt=r'''
q = int(input())
for _ in range(q):
    price, *coins = map(int, input().split())
    x = sum(coins) - price
    if x < 0:
        print(f'NEED {-x} MORE')
    elif x == 0:
        print('NO CHANGE')
    else:
        out = []
        for c in (50, 20, 10, 5, 2, 1):
            out += [str(c)] * (x // c)
            x %= c
        print(' '.join(out))
''',
        tests=lambda r: [lines(1, '1 1'), lines(1, '200 1'), lines(1, '1 50'), lines(3, '9 10', '4 5', '1 2')] + [
            (lambda q: lines(q, *[ints([r.randint(1, 200)] + [r.choice([1, 2, 5, 10, 20, 50]) for _ in range(r.randint(1, 20))]) for _ in range(q)]))(
                r.randint(1, 50)) for _ in range(5)],
    ),
    Problem(
        slug='wandering-ant', title='The Wandering Ant', level=2,
        statement='<p>An ant walks on a grid of white cells. It starts on a given cell, facing up, and every step it follows two '
                  'rules:</p>'
                  '<ul><li>On a <strong>white</strong> cell (<code>.</code>): turn 90° right, paint the cell black, step forward.</li>'
                  '<li>On a <strong>black</strong> cell (<code>#</code>): turn 90° left, paint the cell white, step forward.</li></ul>'
                  '<p>The grid wraps around: stepping off the right edge brings the ant back on the left edge of the same row, '
                  'stepping off the top brings it to the bottom, and so on. Show the grid after <code>k</code> steps and where the ant '
                  'is.</p>',
        input='<p>The first line holds <code>n</code>, <code>m</code> and <code>k</code>. The second holds the ant\'s starting row '
              'and column (counted from 1).</p>',
        output='<p>The grid (<code>n</code> lines of <code>m</code> characters), then the ant\'s row and column.</p>',
        constraints='<p>1 ≤ n, m ≤ 20; 0 ≤ k ≤ 2000.</p>',
        examples=[('3 3 3\n2 2\n', '...\n.##\n..#\n3 2\n',
                   'Step 1: white, turn right (now facing right), paint, move to row 2 column 3. Step 2: white, turn right (now '
                   'facing down), paint, move to row 3 column 3. Step 3: white, turn right (now facing left), paint, move to row 3 '
                   'column 2.')],
        hint='<p>Keep the direction as a number 0–3 (up, right, down, left) with two lists <code>dr</code> and <code>dc</code>. '
             'Turning right is <code>(d + 1) % 4</code>, left is <code>(d + 3) % 4</code>. Wrapping is <code>% n</code> and '
             '<code>% m</code>.</p>',
        solution=r'''
n, m, k = map(int, input().split())
r, c = map(int, input().split())
r -= 1
c -= 1
grid = [['.'] * m for _ in range(n)]
dr = [-1, 0, 1, 0]
dc = [0, 1, 0, -1]
d = 0
for _ in range(k):
    if grid[r][c] == '.':
        d = (d + 1) % 4
        grid[r][c] = '#'
    else:
        d = (d + 3) % 4
        grid[r][c] = '.'
    r = (r + dr[d]) % n
    c = (c + dc[d]) % m
for row in grid:
    print(''.join(row))
print(r + 1, c + 1)
''',
        alt=r'''
n, m, k = map(int, input().split())
r, c = map(int, input().split())
black = []
dirs = [(-1, 0), (0, 1), (1, 0), (0, -1)]
d = 0
for _ in range(k):
    if (r, c) in black:
        black.remove((r, c))
        d = (d - 1) % 4
    else:
        black.append((r, c))
        d = (d + 1) % 4
    r = (r - 1 + dirs[d][0]) % n + 1
    c = (c - 1 + dirs[d][1]) % m + 1
for i in range(1, n + 1):
    print(''.join('#' if (i, j) in black else '.' for j in range(1, m + 1)))
print(r, c)
''',
        tests=lambda r: [lines('1 1 0', '1 1'), lines('1 1 5', '1 1'), lines('1 4 7', '1 2'), lines('2 2 10', '2 2'), lines('5 5 0', '3 3')] + [
            (lambda n, m: lines(f'{n} {m} {r.randint(0, 2000)}', f'{r.randint(1, n)} {r.randint(1, m)}'))(r.randint(1, 20), r.randint(1, 20))
            for _ in range(5)],
    ),
    Problem(
        slug='bouncing-ball', title='Bouncing Ball', level=2,
        statement='<p>A ball moves diagonally inside a box of <code>n</code> rows and <code>m</code> columns, one cell per step. Its '
                  'direction is written as two letters: <code>U</code> or <code>D</code> (up or down) and <code>L</code> or '
                  '<code>R</code> (left or right).</p>'
                  '<p>Before every step, the ball checks where it is about to go. If that row is outside the box, it switches '
                  'between <code>U</code> and <code>D</code>; if that column is outside the box, it switches between <code>L</code> '
                  'and <code>R</code> (in a corner, both happen). Then it moves one cell in its new direction. A step on which the '
                  'direction changed counts as one bounce.</p>'
                  '<p>Where is the ball after <code>t</code> steps, and how many times did it bounce?</p>',
        input='<p>The first line holds <code>n</code> and <code>m</code>. The second holds the starting row, column (counted from 1) '
              'and direction. The third holds <code>t</code>.</p>',
        output='<p>Two lines: the final row and column, then the number of bounces.</p>',
        constraints='<p>2 ≤ n, m ≤ 50; 0 ≤ t ≤ 10000.</p>',
        examples=[('3 4\n1 1 DR\n5\n', '2 2\n3\n',
                   'The ball goes to (2, 2), (3, 3), then bounces off the floor to (2, 4), bounces off the right wall to (1, 3), and '
                   'bounces off the ceiling to (2, 2).')],
        hint='<p>Store the direction as two numbers <code>dr</code> and <code>dc</code>, each +1 or −1. A bounce simply flips the '
             'sign of one of them.</p>',
        solution=r'''
n, m = map(int, input().split())
parts = input().split()
r, c = int(parts[0]), int(parts[1])
dr = -1 if parts[2][0] == 'U' else 1
dc = -1 if parts[2][1] == 'L' else 1
t = int(input())
bounces = 0
for _ in range(t):
    bounced = False
    if not 1 <= r + dr <= n:
        dr = -dr
        bounced = True
    if not 1 <= c + dc <= m:
        dc = -dc
        bounced = True
    if bounced:
        bounces += 1
    r += dr
    c += dc
print(r, c)
print(bounces)
''',
        alt=r'''
n, m = map(int, input().split())
a, b, d = input().split()
pos = [int(a), int(b)]
vel = [1 if d[0] == 'D' else -1, 1 if d[1] == 'R' else -1]
size = [n, m]
t = int(input())
count = 0
for _ in range(t):
    flips = 0
    for k in range(2):
        if pos[k] + vel[k] < 1 or pos[k] + vel[k] > size[k]:
            vel[k] *= -1
            flips += 1
    count += flips > 0
    pos = [pos[0] + vel[0], pos[1] + vel[1]]
print(*pos)
print(count)
''',
        tests=lambda r: [lines('2 2', '1 1 UL', 1), lines('2 2', '1 1 DR', 4), lines('2 5', '2 3 UR', 0), lines('50 50', '50 50 DR', 10000),
                         lines('3 3', '2 2 UR', 7)] + [ball_case(r) for _ in range(5)],
    ),
    Problem(
        slug='snake-game', title='Snake', level=2,
        statement='<p>Program the classic snake game. The board has <code>n</code> rows and <code>m</code> columns. The snake '
                  'starts as a single cell. Food appears on the board one piece at a time, in the order given; when a piece is '
                  'eaten, the next one appears (food never appears under the snake). Each command <code>U</code>, <code>D</code>, '
                  '<code>L</code> or <code>R</code> moves the head one cell; the body follows.</p>'
                  '<ul><li>If the head would leave the board, the game is over.</li>'
                  '<li>If the head moves onto the food, the snake eats it and grows: its tail stays where it was this move.</li>'
                  '<li>Otherwise the tail moves up first, and then, if the head lands on the snake\'s body, the game is over. '
                  '(So the head <em>may</em> move into the cell the tail has just left.)</li></ul>'
                  '<p>Report whether the snake survives all the commands, and its final length.</p>',
        input='<p>The first line holds <code>n</code> and <code>m</code>; the second holds the starting row and column. The third '
              'holds <code>f</code>, followed by <code>f</code> lines with the food positions in the order they appear. The last '
              'line holds the commands.</p>',
        output='<p>Two lines: <code>Survived</code> or <code>Game over on move t</code>; then <code>Length L</code>, the length of '
               'the snake just before the fatal move (or at the end). Commands after a game over are ignored.</p>',
        constraints='<p>1 ≤ n, m ≤ 10; 0 ≤ f ≤ 30; 1 to 300 commands; rows and columns are counted from 1.</p>',
        examples=[('4 4\n1 1\n2\n1 3\n3 3\nRRDDLURR\n', 'Survived\nLength 3\n'),
                  ('3 3\n1 1\n4\n1 2\n1 3\n2 3\n2 2\nRRDLUR\n', 'Game over on move 5\nLength 5\n',
                   'After four meals the snake is (2,2) (2,3) (1,3) (1,2) (1,1), head first. Moving up, the tail leaves (1,1), but the '
                   'head lands on (1,2), which is still body.'),
                  ('2 3\n1 1\n0\nRRR\n', 'Game over on move 3\nLength 1\n')],
        hint='<p>Keep the snake as a list of cells, head first. A move is <code>insert(0, new_head)</code>, and when the snake does '
             'not grow, also <code>pop()</code> the tail. When it does not grow, the tail is not in the way: compare the new head with '
             '<code>snake[:-1]</code>.</p>',
        solution=r'''
def step(ch):
    if ch == 'U':
        return -1, 0
    if ch == 'D':
        return 1, 0
    if ch == 'L':
        return 0, -1
    return 0, 1

n, m = map(int, input().split())
r, c = map(int, input().split())
f = int(input())
foods = [tuple(map(int, input().split())) for _ in range(f)]
cmds = input().strip()
snake = [(r, c)]
eaten = 0
over = 0
for t in range(len(cmds)):
    dr, dc = step(cmds[t])
    head = (snake[0][0] + dr, snake[0][1] + dc)
    if not (1 <= head[0] <= n and 1 <= head[1] <= m):
        over = t + 1
        break
    if eaten < f and head == foods[eaten]:
        eaten += 1
    else:
        if head in snake[:-1]:     # the body without the tail, which moves away
            over = t + 1
            break
        snake.pop()
    snake.insert(0, head)
if over:
    print('Game over on move', over)
else:
    print('Survived')
print('Length', len(snake))
''',
        alt=r'''
import sys
data = sys.stdin.read().split()
n, m, r, c, f = map(int, data[:5])
foods = [(int(data[5 + 2 * i]), int(data[6 + 2 * i])) for i in range(f)]
cmds = data[5 + 2 * f] if len(data) > 5 + 2 * f else ''
body = [(r, c)]
length = 1
k = 0
res = 'Survived'
for t, ch in enumerate(cmds, 1):
    hr, hc = body[-1]
    hr += (ch == 'D') - (ch == 'U')
    hc += (ch == 'R') - (ch == 'L')
    if hr < 1 or hr > n or hc < 1 or hc > m:
        res = f'Game over on move {t}'
        break
    grow = k < f and (hr, hc) == foods[k]
    if grow:
        k += 1
    rest = body if grow else body[1:]
    if (hr, hc) in rest:
        res = f'Game over on move {t}'
        break
    body = rest + [(hr, hc)]
print(res)
print(f'Length {len(body)}')
''',
        explanation='<p>The order of the steps is the whole difficulty. When the snake does not eat, its tail moves away <em>before</em> '
                    'the collision check, so chasing your own tail is allowed. When it eats, the tail stays.</p>',
        tests=lambda r: [lines('1 1', '1 1', 0, 'U'), lines('1 2', '1 1', 1, '1 2', 'RL'), lines('2 2', '1 1', 1, '1 2', 'RDLU'),
                         lines('2 2', '1 1', 3, '1 2', '2 2', '2 1', 'RDLURDLU')] + [
            snake_input(r, r.randint(2, 10), r.randint(2, 10), r.randint(1, 300)) for _ in range(6)],
    ),
]


def rand_board(r, R, C, w=(3, 2, 2)):
    return [r.choices('.XO', weights=w, k=C) for _ in range(R)]


def gravity_board(r, R, C, fill=None):
    """A board obeying gravity (from a random game that does not stop at a win)."""
    k = r.randint(0, R * C) if fill is None else fill
    return random_game(r, R, C, 99, upto=k, stop=False)[1]


def dims(r, lo=1, hi=9):
    return r.randint(lo, hi), r.randint(lo, hi)


PROBLEMS += [
    # ── Level 2: the project, step by step ──────────────────────────────
    Problem(
        slug='show-board', title='Project Step 1: Show the Board', level=2,
        statement=RULES + '<p>The first function of the project reads a board and prints it neatly, with the column numbers '
                          'underneath, so players can see where to drop their next piece.</p>',
        input='<p>The first line holds <code>R</code> and <code>C</code>, ' + BOARD_IN + '.</p>',
        output='<p>' + SHOW_OUT[0].upper() + SHOW_OUT[1:] + '.</p>',
        constraints='<p>1 ≤ R, C ≤ 9.</p>',
        examples=[('3 4\n....\n.X..\nOXO.\n', '. . . .\n. X . .\nO X O .\n-------\n1 2 3 4\n')],
        hint='<p><code>\' \'.join(row)</code> puts a space between the characters of a row. For <code>C</code> columns the dash '
             'line has <code>2 * C - 1</code> dashes.</p>',
        solution=SHOW_PY + r'''
R, C = map(int, input().split())
board = [list(input()) for _ in range(R)]
show(board)
''',
        alt=r'''
R, C = map(int, input().split())
for _ in range(R):
    print(*input())
print('-' * (2 * C - 1))
print(*range(1, C + 1))
''',
        tests=lambda r: [brd([['.']]), brd([['X']]), brd(from_rows('XOXOXOXOX')), brd([['O'] for _ in range(9)]), brd(new_board(9, 9))] + [
            brd(gravity_board(r, *dims(r))) for _ in range(5)],
    ),
    Problem(
        slug='whose-turn', title='Project Step 2: Whose Turn Is It?', level=2,
        statement=RULES + '<p>Given a board, work out whose turn it is. Since X always moves first and players alternate, the '
                          'counts of pieces tell you: equal counts mean X is to move, one more X than O means O is to move. Any '
                          'other counts are impossible.</p>',
        input='<p>The first line holds <code>R</code> and <code>C</code>, ' + BOARD_IN + '.</p>',
        output='<p><code>INVALID</code> if the counts are impossible. Otherwise <code>NOBODY</code> if the board has no empty cell '
               'left, or else <code>X</code> or <code>O</code>: the player to move.</p>',
        constraints='<p>1 ≤ R, C ≤ 9.</p>',
        examples=[('3 3\n...\n.X.\nOX.\n', 'O\n'), ('2 2\nXO\nOX\n', 'NOBODY\n'), ('2 3\n...\nOO.\n', 'INVALID\n')],
        hint='<p>Count with <code>row.count(\'X\')</code> for every row. Check for <code>INVALID</code> first.</p>',
        solution=r'''
def count(board, ch):
    total = 0
    for row in board:
        total += row.count(ch)
    return total

R, C = map(int, input().split())
board = [input() for _ in range(R)]
x = count(board, 'X')
o = count(board, 'O')
if x != o and x != o + 1:
    print('INVALID')
elif count(board, '.') == 0:
    print('NOBODY')
elif x == o:
    print('X')
else:
    print('O')
''',
        alt=r'''
import sys
d = sys.stdin.read().split()
s = ''.join(d[2:])
x, o = s.count('X'), s.count('O')
if x - o not in (0, 1):
    print('INVALID')
else:
    print('NOBODY' if '.' not in s else ('X' if x == o else 'O'))
''',
        tests=lambda r: [brd([['.']]), brd([['X']]), brd([['O']]), brd(from_rows('XO', 'XO')), brd(from_rows('XXX', 'OOO', 'XXO'))] + [
            brd(gravity_board(r, *dims(r))) for _ in range(3)] + [brd(rand_board(r, *dims(r, 1, 4))) for _ in range(3)],
    ),
    Problem(
        slug='floating-pieces', title='Project Step 3: Pieces in the Air', level=2,
        statement=RULES + '<p>In a real game a piece can never hang in the air: the cell directly below every piece is either '
                          'another piece or the floor. A board typed in by hand might break that rule. Find every piece that has '
                          'an empty cell directly below it.</p>',
        input='<p>The first line holds <code>R</code> and <code>C</code>, ' + BOARD_IN + '.</p>',
        output='<p>The number of floating pieces, then one line per floating piece with its row and column (counted from 1), in '
               'reading order: top row first, left to right within a row.</p>',
        constraints='<p>1 ≤ R, C ≤ 9.</p>',
        examples=[('3 3\nX.O\n..X\n.O.\n', '2\n1 1\n2 3\n',
                   'The X at row 1, column 1 and the X at row 2, column 3 both have an empty cell below them. The O at the top right '
                   'stands on that X, and pieces in the bottom row stand on the floor.')],
        hint='<p>Look at every cell except those in the bottom row. Which two things must be true for it to count?</p>',
        solution=r'''
R, C = map(int, input().split())
board = [input() for _ in range(R)]
found = []
for r in range(R - 1):
    for c in range(C):
        if board[r][c] != '.' and board[r + 1][c] == '.':
            found.append((r + 1, c + 1))
print(len(found))
for r, c in found:
    print(r, c)
''',
        alt=r'''
R, C = map(int, input().split())
b = [input() for _ in range(R)] + ['#' * C]
out = [f'{i + 1} {j + 1}' for i in range(R) for j in range(C) if b[i][j] in 'XO' and b[i + 1][j] == '.']
print(len(out))
for s in out:
    print(s)
''',
        tests=lambda r: [brd([['X']]), brd(from_rows('X', '.')), brd(from_rows('O', 'X', '.')), brd(from_rows('XO', 'OX'))] + [
            brd(gravity_board(r, *dims(r))) for _ in range(2)] + [brd(rand_board(r, *dims(r))) for _ in range(4)],
    ),
    Problem(
        slug='column-heights', title='Project Step 4: How Tall Are the Stacks?', level=2,
        statement=RULES + '<p>For each column, count how many pieces it holds. Then count how many more moves can still be played '
                          'before the board is full.</p>',
        input='<p>The first line holds <code>R</code> and <code>C</code>, ' + BOARD_IN + '. No piece floats in the air.</p>',
        output='<p>Two lines: the <code>C</code> column heights, left to right, separated by single spaces; then the number of '
               'moves left.</p>',
        constraints='<p>1 ≤ R, C ≤ 9.</p>',
        examples=[('3 4\n....\n.X..\nOXO.\n', '1 2 1 0\n8\n')],
        hint='<p>A column is not a list in our board, so collect it: <code>board[r][c]</code> for every row <code>r</code>.</p>',
        solution=r'''
def height(board, c):
    h = 0
    for row in board:
        if row[c] != '.':
            h += 1
    return h

R, C = map(int, input().split())
board = [input() for _ in range(R)]
heights = [height(board, c) for c in range(C)]
print(*heights)
print(R * C - sum(heights))
''',
        alt=r'''
R, C = map(int, input().split())
b = [input() for _ in range(R)]
cols = [''.join(col) for col in zip(*b)]
print(' '.join(str(R - col.count('.')) for col in cols))
print(sum(col.count('.') for col in cols))
''',
        tests=lambda r: [brd([['.']]), brd([['O']]), brd(new_board(9, 9)), brd(gravity_board(r, 4, 4, 16))] + [
            brd(gravity_board(r, *dims(r))) for _ in range(5)],
    ),
    Problem(
        slug='open-columns', title='Project Step 5: Open Columns, Centre First', level=2,
        statement=RULES + '<p>A column is <em>open</em> (a legal move) if its top cell is empty. List the open columns, but in the '
                          'order a sensible player would look at them: closest to the centre of the board first. The centre is '
                          'at <code>(C + 1) / 2</code>, which is between two columns when <code>C</code> is even. When two columns '
                          'are equally close, the one on the left comes first.</p>',
        input='<p>The first line holds <code>R</code> and <code>C</code>, ' + BOARD_IN + '. No piece floats in the air.</p>',
        output='<p>The open columns in that order, separated by single spaces, or <code>FULL</code> if there are none.</p>',
        constraints='<p>1 ≤ R, C ≤ 9.</p>',
        examples=[('3 5\n.X...\n.O.X.\nXXOOX\n', '3 4 1 5\n', 'Column 2 is full. Column 3 is the centre; then 4 (one away), then 1 and 5 '
                                                           '(two away each, left first).'),
                  ('2 4\n....\n....\n', '2 3 1 4\n', 'The centre is at 2.5, so columns 2 and 3 are equally close.')],
        hint='<p>Doubling avoids halves: the distance of column <code>c</code> from the centre, times 2, is '
             '<code>abs(2 * c - (C + 1))</code>. <code>sorted</code> with a <code>key</code> keeps ties in their original '
             '(left to right) order.</p>',
        solution=r'''
R, C = map(int, input().split())
board = [input() for _ in range(R)]
open_cols = [c for c in range(1, C + 1) if board[0][c - 1] == '.']
open_cols = sorted(open_cols, key=lambda c: abs(2 * c - (C + 1)))
if open_cols:
    print(*open_cols)
else:
    print('FULL')
''',
        alt=r'''
R, C = map(int, input().split())
top = input()
for _ in range(R - 1):
    input()
out = []
for d in range(0, 2 * C + 1):
    for c in range(1, C + 1):
        if abs(2 * c - C - 1) == d and top[c - 1] == '.':
            out.append(str(c))
print(' '.join(out) if out else 'FULL')
''',
        tests=lambda r: [brd([['.']]), brd([['X']]), brd(from_rows('X.X.X')), brd(new_board(1, 9)), brd(new_board(3, 8)),
                         brd(gravity_board(r, 3, 3, 9))] + [brd(gravity_board(r, *dims(r))) for _ in range(4)],
    ),
    Problem(
        slug='landing-spot', title='Project Step 6: Where Will It Land?', level=2,
        statement=RULES + '<p>Write the function at the heart of the game: given a column, find the row where a dropped piece would '
                          'land. Answer several questions about the same board. The questions are only "what if": no piece is '
                          'actually dropped.</p>',
        input='<p>The first line holds <code>R</code> and <code>C</code>, ' + BOARD_IN + '. No piece floats in the air. The next '
              'line holds <code>q</code>, and each of the last <code>q</code> lines holds a column number.</p>',
        output='<p>For each question, the row (counted from 1, top row = 1) where the piece would land, or <code>FULL</code>.</p>',
        constraints='<p>1 ≤ R, C ≤ 9; 1 ≤ q ≤ 20; every column number is between 1 and <code>C</code>.</p>',
        examples=[('3 3\nX..\nOX.\nXOO\n3\n1\n2\n3\n', 'FULL\n1\n2\n')],
        hint='<p>Scan the column from the bottom row upwards and stop at the first empty cell. If you never find one, the column is '
             'full. Tutorial section 7 has this function.</p>',
        solution=LAND_PY + r'''
R, C = map(int, input().split())
board = [list(input()) for _ in range(R)]
q = int(input())
for _ in range(q):
    c = int(input()) - 1
    r = landing_row(board, c)
    if r == -1:
        print('FULL')
    else:
        print(r + 1)
''',
        alt=r'''
R, C = map(int, input().split())
b = [input() for _ in range(R)]
for _ in range(int(input())):
    c = int(input()) - 1
    empty = sum(1 for row in b if row[c] == '.')
    print(empty if empty else 'FULL')
''',
        explanation='<p>Because no piece floats, the empty cells of a column are exactly its top part, so the second solution just '
                    'counts them: with <code>e</code> empty cells the piece lands in row <code>e</code>.</p>',
        tests=lambda r: [lines('1 1', '.', 1, 1), lines('1 1', 'X', 1, 1), lines('4 1', '.', '.', 'X', 'O', 2, 1, 1)] + [
            (lambda R, C: (lambda b: lines(f'{R} {C}', *rows(b), q := r.randint(1, 20), *[r.randint(1, C) for _ in range(q)]))(
                gravity_board(r, R, C)))(*dims(r)) for _ in range(6)],
    ),
    Problem(
        slug='drop-pieces', title='Project Step 7: Drop the Pieces', level=2,
        statement=RULES + '<p>Start from an empty board and play a list of moves, X first and then taking turns. Each move is a '
                          'column number. Every move is legal (the column exists and is not full). Don\'t worry about wins in this '
                          'step: just play all the moves and show the board.</p>',
        input='<p>The first line holds <code>R</code> and <code>C</code>. The second holds <code>n</code>, and the third holds the '
              '<code>n</code> moves.</p>',
        output='<p>' + SHOW_OUT[0].upper() + SHOW_OUT[1:] + '.</p>',
        constraints='<p>1 ≤ R, C ≤ 9; 1 ≤ n ≤ R · C.</p>',
        examples=[('3 4\n5\n2 2 1 3 2\n', '. X . .\n. O . .\nX X O .\n-------\n1 2 3 4\n')],
        hint='<p>Reuse <code>landing_row</code> and <code>show</code>. The player for move number <code>t</code> (from 0) is X when '
             '<code>t</code> is even.</p>',
        solution=LAND_PY + SHOW_PY + r'''
R, C = map(int, input().split())
n = int(input())
moves = list(map(int, input().split()))
board = [['.'] * C for _ in range(R)]
player = 'X'
for c in moves:
    r = landing_row(board, c - 1)
    board[r][c - 1] = player
    if player == 'X':
        player = 'O'
    else:
        player = 'X'
show(board)
''',
        alt=r'''
R, C = map(int, input().split())
n = int(input())
mv = list(map(int, input().split()))
cols = [[] for _ in range(C)]
for t, c in enumerate(mv):
    cols[c - 1].append('XO'[t % 2])
for r in range(R):
    level = R - 1 - r
    print(' '.join(cols[c][level] if level < len(cols[c]) else '.' for c in range(C)))
print('-' * (2 * C - 1))
print(' '.join(str(c + 1) for c in range(C)))
''',
        tests=lambda r: [lines('1 1', 1, 1), lines('3 1', 3, '1 1 1'), lines('1 5', 5, '5 4 3 2 1')] + [
            (lambda R, C: (lambda m: lines(f'{R} {C}', len(m), ints(m)))(random_game(r, R, C, 99, upto=r.randint(1, R * C), stop=False)[0]))(*dims(r))
            for _ in range(6)],
    ),
    Problem(
        slug='across-or-down', title='Project Step 8: Across or Down', level=2,
        statement=RULES + '<p>Start on the win check with the two easy directions. For each player, decide whether they have at '
                          'least <code>K</code> pieces in a row <em>across</em> (side by side in one row) or <em>down</em> (one above '
                          'the other in one column). Ignore diagonals for now. The board may be any pattern, not necessarily one '
                          'from a real game.</p>',
        input='<p>The first line holds <code>R</code>, <code>C</code> and <code>K</code>, ' + BOARD_IN + '.</p>',
        output='<p>Two lines: <code>X YES</code> or <code>X NO</code>, then <code>O YES</code> or <code>O NO</code>.</p>',
        constraints='<p>1 ≤ R, C ≤ 9; 2 ≤ K ≤ 9.</p>',
        examples=[('4 5 3\n.....\nX....\nXOOO.\nXXOX.\n', 'X YES\nO YES\n', 'X has three down in column 1; O has three across in row 3.'),
                  ('4 5 4\n.....\nX....\nXOOO.\nXXOX.\n', 'X NO\nO NO\n')],
        hint='<p>Walk along each row keeping a "current run" counter that resets whenever the piece changes. Then do the same down '
             'each column.</p>',
        solution=r'''
def longest_run(cells, p):
    best = run = 0
    for ch in cells:
        if ch == p:
            run += 1
            best = max(best, run)
        else:
            run = 0
    return best

def across_or_down(board, p, K):
    R, C = len(board), len(board[0])
    for row in board:
        if longest_run(row, p) >= K:
            return True
    for c in range(C):
        column = [board[r][c] for r in range(R)]
        if longest_run(column, p) >= K:
            return True
    return False

R, C, K = map(int, input().split())
board = [input() for _ in range(R)]
for p in 'XO':
    if across_or_down(board, p, K):
        print(p, 'YES')
    else:
        print(p, 'NO')
''',
        alt=r'''
R, C, K = map(int, input().split())
b = [input() for _ in range(R)]
lines_ = b + [''.join(col) for col in zip(*b)]
for p in 'XO':
    print(p, 'YES' if any(p * K in s for s in lines_) else 'NO')
''',
        explanation='<p>The second solution turns every row and column into a string and asks whether <code>\'X\' * K</code> appears '
                    'inside it.</p>',
        tests=lambda r: [brd([['X']], 2), brd(from_rows('XX'), 2), brd(from_rows('O', 'O'), 2), brd(from_rows('XOX', 'OXO', 'XOX'), 2),
                         brd(from_rows('XXXXXXXX.'), 9)] + [
            (lambda R, C: brd(rand_board(r, R, C, (1, 3, 3)), r.randint(2, max(2, min(5, max(R, C))))))(*dims(r)) for _ in range(5)],
    ),
    Problem(
        slug='diagonal-lines', title='Project Step 9: Corner to Corner', level=2,
        statement=RULES + '<p>Now the diagonals, which are the ones everybody forgets. A diagonal line can slope down to the right '
                          '(<code>\\</code>) or down to the left (<code>/</code>). For each player, count the diagonal lines of '
                          '<em>exactly</em> <code>K</code> cells that are filled with only that player\'s pieces. Lines may overlap: '
                          'four X in a diagonal hold two lines of 3.</p>',
        input='<p>The first line holds <code>R</code>, <code>C</code> and <code>K</code>, ' + BOARD_IN + '.</p>',
        output='<p>Two lines: <code>X</code> and its count, then <code>O</code> and its count.</p>',
        constraints='<p>1 ≤ R, C ≤ 9; 2 ≤ K ≤ 9.</p>',
        examples=[('4 4 3\nX..O\n.XO.\n.OX.\nO..X\n', 'X 2\nO 2\n',
                   'The four X on the <code>\\</code> diagonal contain two lines of 3 (starting at row 1 and at row 2). The same goes for '
                   'the four O on the <code>/</code> diagonal.'),
                  ('3 3 2\nXOX\n.X.\nO.O\n', 'X 2\nO 0\n')],
        hint='<p>Try every cell as the <em>top</em> end of a line, in both directions <code>(1, 1)</code> and <code>(1, -1)</code>. '
             'Check the line stays on the board before looking at its cells.</p>',
        solution=r'''
def count_diagonals(board, p, K):
    R, C = len(board), len(board[0])
    count = 0
    for r in range(R):
        for c in range(C):
            for dr, dc in ((1, 1), (1, -1)):
                end_r, end_c = r + (K - 1) * dr, c + (K - 1) * dc
                if 0 <= end_r < R and 0 <= end_c < C:
                    ok = True
                    for k in range(K):
                        if board[r + k * dr][c + k * dc] != p:
                            ok = False
                    if ok:
                        count += 1
    return count

R, C, K = map(int, input().split())
board = [input() for _ in range(R)]
for p in 'XO':
    print(p, count_diagonals(board, p, K))
''',
        alt=r'''
R, C, K = map(int, input().split())
b = [input() for _ in range(R)]
diags = []
for s in range(-(C - 1), R):
    diags.append(''.join(b[i][i - s] for i in range(R) if 0 <= i - s < C))
for s in range(R + C - 1):
    diags.append(''.join(b[i][s - i] for i in range(R) if 0 <= s - i < C))
for p in 'XO':
    print(p, sum(1 for d in diags for k in range(len(d) - K + 1) if d[k:k + K] == p * K))
''',
        tests=lambda r: [brd([['X']], 2), brd(from_rows('X.', '.X'), 2), brd(from_rows('.O', 'O.'), 2), brd(from_rows('XXX', 'XXX', 'XXX'), 2),
                         brd([['O'] * 9 for _ in range(9)], 9)] + [
            (lambda R, C: brd(rand_board(r, R, C, (1, 3, 3)), r.randint(2, 4)))(*dims(r)) for _ in range(5)],
    ),
    Problem(
        slug='longest-line', title='Project Step 10: The Longest Line', level=2,
        statement=RULES + '<p>For each player, find the length of their longest straight line of pieces in any of the four '
                          'directions: across, down, or either diagonal. A player with no pieces has a longest line of 0.</p>',
        input='<p>The first line holds <code>R</code> and <code>C</code>, ' + BOARD_IN + '.</p>',
        output='<p>Two lines: <code>X</code> and its longest line, then <code>O</code> and its longest line.</p>',
        constraints='<p>1 ≤ R, C ≤ 9.</p>',
        examples=[('3 4\nXXO.\nOXXX\nOOXO\n', 'X 3\nO 2\n', 'X has three across in row 2, and also three on the diagonal from the top '
                                                        'left corner.')],
        hint='<p>Use the <code>run_length</code> idea from tutorial section 8: from each piece, walk in each of the four directions '
             'while the pieces match.</p>',
        solution=r'''
def run_length(board, r, c, dr, dc):
    p = board[r][c]
    n = 0
    r, c = r + dr, c + dc
    while 0 <= r < len(board) and 0 <= c < len(board[0]) and board[r][c] == p:
        n += 1
        r, c = r + dr, c + dc
    return n

def longest(board, p):
    best = 0
    for r in range(len(board)):
        for c in range(len(board[0])):
            if board[r][c] == p:
                for dr, dc in ((0, 1), (1, 0), (1, 1), (1, -1)):
                    best = max(best, 1 + run_length(board, r, c, dr, dc))
    return best

R, C = map(int, input().split())
board = [input() for _ in range(R)]
print('X', longest(board, 'X'))
print('O', longest(board, 'O'))
''',
        alt=r'''
R, C = map(int, input().split())
b = [input() for _ in range(R)]
for p in 'XO':
    best = 0
    for dr, dc in ((0, 1), (1, 0), (1, 1), (1, -1)):
        for r in range(R):
            for c in range(C):
                pr, pc = r - dr, c - dc
                if b[r][c] == p and not (0 <= pr < R and 0 <= pc < C and b[pr][pc] == p):
                    k = 0
                    while 0 <= r + k * dr < R and 0 <= c + k * dc < C and b[r + k * dr][c + k * dc] == p:
                        k += 1
                    best = max(best, k)
    print(p, best)
''',
        tests=lambda r: [brd([['.']]), brd([['X']]), brd(from_rows('O', 'O', 'O')), brd(from_rows('..X', '.X.', 'X..')),
                         brd([['O'] * 9 for _ in range(9)])] + [brd(rand_board(r, *dims(r), w=(1, 3, 3))) for _ in range(5)],
    ),
]


def other(p):
    return 'O' if p == 'X' else 'X'


def to_move(b):
    x = sum(row.count('X') for row in b)
    o = sum(row.count('O') for row in b)
    return 'X' if x == o else 'O'


def try_win(b, c, p, K):
    i = land(b, c)
    if i == -1:
        return False
    b[i][c] = p
    ok = won_at(b, i, c, K)
    b[i][c] = '.'
    return ok


def w2_kind(b, K):
    """'now', 'two' or 'no' for the win-in-two problem (used to balance the tests)."""
    p, C = to_move(b), len(b[0])
    q = other(p)
    if any(try_win(b, c, p, K) for c in range(C)):
        return 'now'
    for c in range(C):
        i = land(b, c)
        if i == -1:
            continue
        b[i][c] = p
        replies = [d for d in range(C) if b[0][d] == '.']
        good = bool(replies)
        for d in replies:
            j = land(b, d)
            b[j][d] = q
            if won_at(b, j, d, K) or not any(try_win(b, e, p, K) for e in range(C)):
                good = False
            b[j][d] = '.'
            if not good:
                break
        b[i][c] = '.'
        if good:
            return 'two'
    return 'no'


def pick_positions(r, want, kind_of, maker, tries=4000):
    """Collect positions so that every kind in `want` (kind -> count) is represented."""
    got = {k: [] for k in want}
    for _ in range(tries):
        b = maker()
        k = kind_of(b)
        if k in got and len(got[k]) < want[k]:
            got[k].append(b)
        if all(len(got[k]) >= want[k] for k in want):
            break
    return [b for k in want for b in got[k]]


def block_kind(b, K):
    p, C = to_move(b), len(b[0])
    if any(try_win(b, c, p, K) for c in range(C)):
        return 'win'
    t = sum(try_win(b, c, other(p), K) for c in range(C))
    return 'safe' if t == 0 else ('block1' if t == 1 else 'block2')


def win_count_kind(b, K):
    p = to_move(b)
    n = sum(try_win(b, c, p, K) for c in range(len(b[0])))
    return min(n, 2)


def smart_kind(b, K):
    k = block_kind(b, K)
    if k != 'safe':
        return k
    p, C = to_move(b), len(b[0])
    q = other(p)
    order = sorted([c for c in range(C) if b[0][c] == '.'], key=lambda c: abs(2 * c - (C - 1)))
    safe = []
    for c in order:
        i = land(b, c)
        b[i][c] = p
        safe.append(not any(try_win(b, d, q, K) for d in range(C)))
        b[i][c] = '.'
    if not any(safe):
        return 'nosafe'
    return 'centre' if safe[0] else 'skip'


def illegal_case(r, R, C, K):
    moves, b, win = random_game(r, R, C, K, centre=0.3)
    kind = r.choice(['none', 'cut', 'range', 'full', 'full', 'over'])
    if kind == 'cut':
        return lines(f'{R} {C} {K}', k := r.randint(1, len(moves)), ints(moves[:k]))
    if kind == 'range':
        t = r.randint(0, len(moves) - 1)
        bad = r.choice([r.randint(-5, 0), r.randint(C + 1, 15)])
        mv = moves[:t] + [bad] + [r.randint(1, C) for _ in range(r.randint(0, 3))]
        return lines(f'{R} {C} {K}', len(mv), ints(mv))
    if kind == 'full':
        bb = new_board(R, C)
        for t, c in enumerate(moves):
            full = [j for j in range(C) if bb[0][j] != '.']
            if full and r.random() < 0.5:
                mv = moves[:t] + [r.choice(full) + 1] + [r.randint(1, C) for _ in range(r.randint(0, 3))]
                return lines(f'{R} {C} {K}', len(mv), ints(mv))
            bb[land(bb, c - 1)][c - 1] = 'X'
    if kind in ('over', 'full'):
        mv = moves + [r.randint(1, C) for _ in range(r.randint(1, 3))]
        return lines(f'{R} {C} {K}', len(mv), ints(mv))
    return lines(f'{R} {C} {K}', len(moves), ints(moves))


def undo_case(r, R, C, n, pu=0.25):
    b, hist, toks = new_board(R, C), [], []
    for _ in range(n):
        free = [c for c in range(C) if b[0][c] == '.']
        if not free or r.random() < pu:
            toks.append('U')
            if hist:
                c = hist.pop()
                b[land(b, c) + 1][c] = '.'
        else:
            c = r.choice(free)
            b[land(b, c)][c] = 'XO'[len(hist) % 2]
            hist.append(c)
            toks.append(str(c + 1))
    return lines(f'{R} {C}', n, ' '.join(toks))


def tourney_case(r, R, C, K, g, names):
    games = []
    for _ in range(g):
        moves = random_game(r, R, C, K, centre=0.4)[0]
        if r.random() < 0.2:
            moves = moves[:r.randint(1, len(moves))]
        games.append(ints(moves))
    return lines(f'{R} {C} {K}', ' '.join(names), g, *games)


def referee_case(r, R, C, K, n, wrong=0.08, bad=0.06):
    b, p, over, out = new_board(R, C), 'X', False, []
    for _ in range(n):
        who = other(p) if r.random() < wrong else p
        y = r.random()
        full = [j + 1 for j in range(C) if b[0][j] != '.']
        if y < bad:
            c = r.choice([r.randint(-5, 0), r.randint(C + 1, 15)])
        elif full and y < 2 * bad:
            c = r.choice(full)
        else:
            c = r.randint(1, C)
        out.append(f'{who} {c}')
        if over or who != p or not 1 <= c <= C or b[0][c - 1] != '.':
            continue
        i = land(b, c - 1)
        b[i][c - 1] = p
        if won_at(b, i, c - 1, K) or all(b[0][j] != '.' for j in range(C)):
            over = True
        p = other(p)
    return lines(f'{R} {C} {K}', n, *out)


HASLINE_PY = r'''
def has_line(board, p, K):
    R, C = len(board), len(board[0])
    for r in range(R):
        for c in range(C):
            for dr, dc in ((0, 1), (1, 0), (1, 1), (1, -1)):
                k = 0
                while k < K and 0 <= r + k * dr < R and 0 <= c + k * dc < C and board[r + k * dr][c + k * dc] == p:
                    k += 1
                if k == K:
                    return True
    return False
'''

TRY_PY = r'''
def wins_if_dropped(board, c, p, K):
    """Would p win by dropping in column c (from 0)? The board is left unchanged."""
    r = landing_row(board, c)
    if r == -1:
        return False
    board[r][c] = p
    result = wins_at(board, r, c, K)
    board[r][c] = '.'
    return result


def to_move(board):
    x = sum(row.count('X') for row in board)
    o = sum(row.count('O') for row in board)
    if x == o:
        return 'X'
    return 'O'


def other(p):
    if p == 'X':
        return 'O'
    return 'X'
'''

CHOOSE_PY = r'''
def choose(board, p, K):
    C = len(board[0])
    q = other(p)
    legal = [c for c in range(C) if board[0][c] == '.']
    for c in legal:                                   # rule 1: win
        if wins_if_dropped(board, c, p, K):
            return c
    for c in legal:                                   # rule 2: block
        if wins_if_dropped(board, c, q, K):
            return c
    order = sorted(legal, key=lambda c: abs(2 * c - (C - 1)))
    for c in order:                                   # rule 3: safe and central
        r = landing_row(board, c)
        board[r][c] = p
        gives_away = False
        for d in range(C):
            if wins_if_dropped(board, d, q, K):
                gives_away = True
        board[r][c] = '.'
        if not gives_away:
            return c
    return order[0]                                   # rule 4: no safe move
'''

ALT_CORE = r'''
def land(b, c):
    for i in range(len(b) - 1, -1, -1):
        if b[i][c] == '.':
            return i
    return -1

def line_through(b, i, j, K):
    R, C, p = len(b), len(b[0]), b[i][j]
    for di, dj in ((0, 1), (1, 0), (1, 1), (1, -1)):
        cells = []
        for s in range(-K + 1, K):
            a, c = i + s * di, j + s * dj
            cells.append(b[a][c] if 0 <= a < R and 0 <= c < C else '#')
        if p * K in ''.join(cells):
            return True
    return False
'''


PROBLEMS += [
    # ── Level 3: finishing the project ───────────────────────────────────
    Problem(
        slug='who-won', title='Project Step 11: Who Has Won?', level=3,
        statement=RULES + '<p>Now the full win check. Given a board from a real game, report the state of the game: has a player '
                          'made a line of <code>K</code> (in any of the four directions), is it a draw (the board is full and nobody '
                          'has a line), or is the game still on?</p>',
        input='<p>The first line holds <code>R</code>, <code>C</code> and <code>K</code>, ' + BOARD_IN + '. The board comes from a real '
              'game that stopped as soon as somebody won, so at most one player has a line.</p>',
        output='<p><code>X wins</code>, <code>O wins</code>, <code>Draw</code> or <code>Game on</code>.</p>',
        constraints='<p>1 ≤ R, C ≤ 9; 2 ≤ K ≤ 9.</p>',
        examples=[('4 4 3\n....\n..X.\n.XO.\nXOO.\n', 'X wins\n', 'The X pieces run diagonally from the bottom left.'),
                  ('2 2 3\nXO\nOX\n', 'Draw\n', 'Nobody can ever make 3 in a row on a 2 × 2 board.'),
                  ('3 3 3\n...\n.O.\nXX.\n', 'Game on\n')],
        hint='<p>Try every cell as the start of a line, in the four directions <code>(0, 1)</code>, <code>(1, 0)</code>, '
             '<code>(1, 1)</code>, <code>(1, -1)</code> (tutorial section 8). Check for a winner <em>before</em> checking for a '
             'full board: the last move can both fill the board and win.</p>',
        solution=HASLINE_PY + r'''
R, C, K = map(int, input().split())
board = [input() for _ in range(R)]
if has_line(board, 'X', K):
    print('X wins')
elif has_line(board, 'O', K):
    print('O wins')
elif all('.' not in row for row in board):
    print('Draw')
else:
    print('Game on')
''',
        alt=ALT_CORE + r'''
R, C, K = map(int, input().split())
b = [input() for _ in range(R)]
w = [b[i][j] for i in range(R) for j in range(C) if b[i][j] != '.' and line_through(b, i, j, K)]
if w:
    print(w[0], 'wins')
elif any('.' in row for row in b):
    print('Game on')
else:
    print('Draw')
''',
        explanation='<p>A program that checks "is the board full?" first would answer <code>Draw</code> for a game whose very last move '
                    'filled the board <em>and</em> made a line. Always look for a winner first.</p>',
        tests=lambda r: [brd([['.']], 2), brd([['X']], 2), brd(from_rows('XO'), 2), brd(from_rows('O.', 'X.', 'X.'), 2),
                         brd(random_game(r, 3, 3, 4)[1], 4), brd(from_rows('XOX', 'XOX', 'OXO'), 3)] + [
            brd(random_game(r, R, C, K, upto=r.choice([None, None, r.randint(0, R * C)]), centre=0.3)[1], K)
            for R, C, K in [(6, 7, 4), (6, 7, 4), (6, 7, 4), (5, 5, 3), (9, 9, 5), (4, 9, 4), (9, 3, 3), (3, 3, 3), (2, 8, 2)]],
    ),
    Problem(
        slug='replay-game', title='Project Step 12: Replay a Game', level=3,
        statement=RULES + '<p>Replay a recorded game from its list of moves on an empty board, X first. Stop as soon as the game '
                          'ends: when a move makes a line of <code>K</code>, or when the board becomes full. Any moves recorded '
                          'after the end are ignored (they might not even be legal).</p>',
        input='<p>The first line holds <code>R</code>, <code>C</code> and <code>K</code>. The second holds <code>n</code>, and the '
              'third holds the <code>n</code> moves (column numbers). Every move before the game ends is legal.</p>',
        output='<p>' + SHOW_OUT[0].upper() + SHOW_OUT[1:] + ' (as it is when the game ends, or after the last move), followed by '
               'one line: <code>X wins on move t</code>, <code>O wins on move t</code>, <code>Draw</code> or '
               '<code>Unfinished</code>.</p>',
        constraints='<p>1 ≤ R, C ≤ 9; 2 ≤ K ≤ 9; 1 ≤ n ≤ 90.</p>',
        examples=[('4 5 3\n9\n2 3 3 4 4 1 4 5 5\n', '. . . . .\n. . . X .\n. . X X .\nO X O O .\n---------\n1 2 3 4 5\nX wins on move 7\n',
                   'Move 7 completes the diagonal from row 4 column 2 up to row 2 column 4. Moves 8 and 9 are never played.'),
                  ('2 2 3\n4\n1 2 2 1\n', 'O X\nX O\n---\n1 2\nDraw\n'),
                  ('3 3 3\n2\n2 2\n', '. . .\n. O .\n. X .\n-----\n1 2 3\nUnfinished\n')],
        hint='<p>After dropping a piece you know exactly where it landed, so only lines through that cell need checking: '
             '<code>wins_at</code> from tutorial section 8. The board is full after move <code>R * C</code>.</p>',
        solution=LAND_PY + WIN_PY + SHOW_PY + r'''
R, C, K = map(int, input().split())
n = int(input())
moves = list(map(int, input().split()))
board = [['.'] * C for _ in range(R)]
player = 'X'
result = 'Unfinished'
for t in range(n):
    c = moves[t] - 1
    r = landing_row(board, c)
    board[r][c] = player
    if wins_at(board, r, c, K):
        result = player + ' wins on move ' + str(t + 1)
        break
    if t + 1 == R * C:
        result = 'Draw'
        break
    if player == 'X':
        player = 'O'
    else:
        player = 'X'
show(board)
print(result)
''',
        alt=ALT_CORE + r'''
R, C, K = map(int, input().split())
n = int(input())
mv = list(map(int, input().split()))
b = [['.'] * C for _ in range(R)]
res = 'Unfinished'
for t, c in enumerate(mv):
    i = land(b, c - 1)
    b[i][c - 1] = 'XO'[t % 2]
    if line_through(b, i, c - 1, K):
        res = f"{'XO'[t % 2]} wins on move {t + 1}"
        break
    if all(ch != '.' for row in b for ch in row):
        res = 'Draw'
        break
for row in b:
    print(*row)
print('-' * (2 * C - 1))
print(*range(1, C + 1))
print(res)
''',
        tests=lambda r: [lines('1 1 2', 1, 1), lines('1 3 2', 3, '1 3 2'), lines('2 1 2', 2, '1 1'), lines('3 3 2', 4, '1 1 2 9')] + [
            (lambda R, C, K: (lambda m: lines(f'{R} {C} {K}', len(m), ints(m)))(
                (lambda g: g[0][:r.randint(1, len(g[0]))] if r.random() < 0.25 else g[0] + [r.randint(1, 9) for _ in range(r.randint(0, 4))])(
                    random_game(r, R, C, K, centre=0.3))))(R, C, K)
            for R, C, K in [(6, 7, 4), (6, 7, 4), (6, 7, 4), (5, 5, 3), (9, 9, 5), (4, 4, 5), (8, 3, 3), (3, 9, 3)]],
    ),
    Problem(
        slug='illegal-moves', title='Project Step 13: Spot the Illegal Move', level=3,
        statement=RULES + '<p>Recorded games can contain mistakes. Replay a game from its moves, X first, and check every move. '
                          'A move is illegal if:</p>'
                          '<ol><li>the game is already over (somebody has won, or the board is full), or</li>'
                          '<li>the column does not exist, or</li>'
                          '<li>the column is full.</li></ol>'
                          '<p>Check the reasons in that order. Stop at the first illegal move.</p>',
        input='<p>The first line holds <code>R</code>, <code>C</code> and <code>K</code>. The second holds <code>n</code>, and the '
              'third holds the <code>n</code> moves.</p>',
        output='<p>' + SHOW_OUT[0].upper() + SHOW_OUT[1:] + ', showing the position after the last legal move. Then the result so '
               'far: <code>X wins on move t</code>, <code>O wins on move t</code>, <code>Draw</code> or <code>Unfinished</code>. '
               'Finally, only if there was an illegal move, one of <code>Move t is illegal: the game is already over</code>, '
               '<code>Move t is illegal: there is no column c</code> or <code>Move t is illegal: column c is full</code>.</p>',
        constraints='<p>1 ≤ R, C ≤ 9; 2 ≤ K ≤ 9; 1 ≤ n ≤ 90; every move is a whole number from −5 to 15.</p>',
        examples=[('3 3 3\n5\n1 1 1 1 2\n', 'X . .\nO . .\nX . .\n-----\n1 2 3\nUnfinished\nMove 4 is illegal: column 1 is full\n'),
                  ('3 3 3\n3\n2 0 2\n', '. . .\n. . .\n. X .\n-----\n1 2 3\nUnfinished\nMove 2 is illegal: there is no column 0\n'),
                  ('3 3 2\n4\n1 2 1 3\n', '. . .\nX . .\nX O .\n-----\n1 2 3\nX wins on move 3\nMove 4 is illegal: the game is already over\n')],
        hint='<p>Keep a variable <code>result</code> that starts as <code>\'Unfinished\'</code>. At the top of the loop, if it is '
             'anything else, the game is over. Check the column number is in range <em>before</em> using it as an index.</p>',
        solution=LAND_PY + WIN_PY + SHOW_PY + r'''
R, C, K = map(int, input().split())
n = int(input())
moves = list(map(int, input().split()))
board = [['.'] * C for _ in range(R)]
player = 'X'
result = 'Unfinished'
problem = ''
for t in range(n):
    c = moves[t]
    if result != 'Unfinished':
        problem = f'Move {t + 1} is illegal: the game is already over'
        break
    if c < 1 or c > C:
        problem = f'Move {t + 1} is illegal: there is no column {c}'
        break
    r = landing_row(board, c - 1)
    if r == -1:
        problem = f'Move {t + 1} is illegal: column {c} is full'
        break
    board[r][c - 1] = player
    if wins_at(board, r, c - 1, K):
        result = f'{player} wins on move {t + 1}'
    elif t + 1 == R * C:
        result = 'Draw'
    if player == 'X':
        player = 'O'
    else:
        player = 'X'
show(board)
print(result)
if problem:
    print(problem)
''',
        alt=ALT_CORE + r'''
R, C, K = map(int, input().split())
n = int(input())
mv = list(map(int, input().split()))
b = [['.'] * C for _ in range(R)]
res, why, placed = None, None, 0
for t, c in enumerate(mv, 1):
    if res:
        why = 'the game is already over'
    elif not 1 <= c <= C:
        why = f'there is no column {c}'
    elif land(b, c - 1) < 0:
        why = f'column {c} is full'
    if why:
        why = f'Move {t} is illegal: {why}'
        break
    i = land(b, c - 1)
    b[i][c - 1] = 'XO'[placed % 2]
    placed += 1
    if line_through(b, i, c - 1, K):
        res = f'{b[i][c - 1]} wins on move {t}'
    elif placed == R * C:
        res = 'Draw'
for row in b:
    print(' '.join(row))
print('-' * (2 * C - 1))
print(' '.join(map(str, range(1, C + 1))))
print(res or 'Unfinished')
if why:
    print(why)
''',
        explanation='<p>Every legal move is placed, so the number of pieces is the move number. That is why <code>t + 1 == R * C</code> '
                    'means the board just became full.</p>',
        tests=lambda r: [lines('1 1 2', 2, '1 1'), lines('1 1 2', 1, -5), lines('2 2 2', 3, '1 2 15'), lines('2 2 3', 5, '1 1 2 2 1')] + [
            illegal_case(r, R, C, K) for R, C, K in [(6, 7, 4), (6, 7, 4), (6, 7, 4), (6, 7, 4), (4, 4, 3), (3, 3, 4), (9, 9, 4), (5, 2, 3)]],
    ),
    Problem(
        slug='take-it-back', title='Project Step 14: Take It Back', level=3,
        statement=RULES + '<p>A practice mode for learners: a player may press <code>U</code> to <em>undo</em> the most recent move '
                          'that is still on the board. Pressing <code>U</code> several times undoes several moves, newest first; '
                          'pressing it on an empty board does nothing. After an undo, it is the turn of the player whose piece was '
                          'removed. (Practice mode ignores wins: just keep playing.)</p>',
        input='<p>The first line holds <code>R</code> and <code>C</code>. The second holds <code>n</code>, and the third holds '
              '<code>n</code> commands: column numbers or <code>U</code>. A column is never full when it is played.</p>',
        output='<p>' + SHOW_OUT[0].upper() + SHOW_OUT[1:] + '. Then <code>X to move</code>, <code>O to move</code>, or '
               '<code>Board full</code> if there is no empty cell.</p>',
        constraints='<p>1 ≤ R, C ≤ 9; 1 ≤ n ≤ 100.</p>',
        examples=[('3 3\n7\n2 2 U 3 3 U 1\n', '. . .\n. . .\nX X O\n-----\n1 2 3\nO to move\n',
                   'X plays 2, O plays 2, the O is taken back. O plays 3, X plays 3, that X is taken back. X plays 1.'),
                  ('2 2\n3\nU 1 1\n', 'O .\nX .\n---\n1 2\nX to move\n')],
        hint='<p>Keep a list of the columns played so far, like a stack: a move appends, <code>U</code> pops. The piece to remove '
             'is the <em>top</em> piece of that column. Whose turn it is depends only on how many moves are on the stack.</p>',
        solution=LAND_PY + SHOW_PY + r'''
R, C = map(int, input().split())
n = int(input())
commands = input().split()
board = [['.'] * C for _ in range(R)]
history = []
for cmd in commands:
    if cmd == 'U':
        if history:
            c = history.pop()
            top = landing_row(board, c) + 1        # the piece just above the lowest empty cell
            board[top][c] = '.'
    else:
        c = int(cmd) - 1
        r = landing_row(board, c)
        if len(history) % 2 == 0:
            board[r][c] = 'X'
        else:
            board[r][c] = 'O'
        history.append(c)
show(board)
if len(history) == R * C:
    print('Board full')
elif len(history) % 2 == 0:
    print('X to move')
else:
    print('O to move')
''',
        alt=r'''
R, C = map(int, input().split())
input()
st = []
for tok in input().split():
    if tok == 'U':
        if st:
            st.pop()
    else:
        st.append(int(tok) - 1)
cols = [[] for _ in range(C)]
for t, c in enumerate(st):
    cols[c].append('XO'[t % 2])
for r in range(R):
    lv = R - 1 - r
    print(' '.join(cols[c][lv] if lv < len(cols[c]) else '.' for c in range(C)))
print('-' * (2 * C - 1))
print(' '.join(str(c) for c in range(1, C + 1)))
print('Board full' if len(st) == R * C else ('X to move' if len(st) % 2 == 0 else 'O to move'))
''',
        explanation='<p>The second solution never removes anything from a board: it keeps only the list of moves, and rebuilds the '
                    'board from it at the end. When a program has an "undo", storing the moves is often simpler than storing the '
                    'board.</p>',
        tests=lambda r: [lines('1 1', 1, 'U'), lines('1 1', 1, '1'), lines('1 1', 3, '1 U 1'), lines('2 1', 4, '1 1 U U')] + [
            undo_case(r, R, C, r.randint(1, 100), pu) for R, C, pu in [(6, 7, 0.25), (6, 7, 0.4), (3, 3, 0.2), (2, 2, 0.15), (9, 9, 0.3), (1, 5, 0.2)]],
    ),
    Problem(
        slug='tip-the-board', title='Project Step 15: Tip the Board Over', level=3,
        statement=RULES + '<p>Someone picks the board up and turns it a quarter turn clockwise, so the old bottom row becomes the '
                          'new left column and the old left column becomes the new top row. Then the pieces fall straight down '
                          'in their new columns, each column keeping its pieces in the same order. Show the new board.</p>',
        input='<p>The first line holds <code>R</code> and <code>C</code>, ' + BOARD_IN + '.</p>',
        output='<p>The new board, which has <code>C</code> rows and <code>R</code> columns, in the <code>show</code> format: rows '
               'with cells separated by single spaces, a line of <code>2R − 1</code> dashes, then the numbers <code>1 … R</code>.</p>',
        constraints='<p>1 ≤ R, C ≤ 9.</p>',
        examples=[('3 4\n....\n.X..\nOXO.\n', '. . .\nO . .\nX . .\nO X .\n-----\n1 2 3\n',
                   'After turning, the old column 1, read from the bottom up, becomes the new top row: <code>O . .</code>. '
                   'The new rows are <code>O . .</code>, <code>X X .</code>, <code>O . .</code>, <code>. . .</code>; '
                   'then the pieces fall.')],
        hint='<p>Do it in two separate steps, each easy to test: turn (row <code>j</code> of the new board is old column '
             '<code>j</code> read from the bottom up), then let every column fall.</p>',
        solution=SHOW_PY + r'''
R, C = map(int, input().split())
board = [input() for _ in range(R)]
# step 1: turn clockwise; new row j is old column j read from the bottom up
turned = [[board[R - 1 - i][j] for i in range(R)] for j in range(C)]
# step 2: gravity; in every column the pieces slide down, keeping their order
for c in range(R):
    pieces = [turned[r][c] for r in range(C) if turned[r][c] != '.']
    column = ['.'] * (C - len(pieces)) + pieces
    for r in range(C):
        turned[r][c] = column[r]
show(turned)
''',
        alt=r'''
R, C = map(int, input().split())
b = [input() for _ in range(R)]
rot = [list(t) for t in zip(*b[::-1])]
nR, nC = C, R
for _ in range(nR):
    for r in range(nR - 1, 0, -1):
        for c in range(nC):
            if rot[r][c] == '.' and rot[r - 1][c] != '.':
                rot[r][c], rot[r - 1][c] = rot[r - 1][c], '.'
for row in rot:
    print(' '.join(row))
print('-' * (2 * nC - 1))
print(' '.join(str(i) for i in range(1, nC + 1)))
''',
        explanation='<p>The second solution turns with <code>zip(*b[::-1])</code> (class 6) and lets pieces fall one cell at a time, '
                    'like bubble sort, until nothing moves.</p>',
        tests=lambda r: [brd([['X']]), brd(from_rows('XO')), brd(from_rows('X', 'O')), brd(from_rows('X..', 'O..', 'X..')), brd(new_board(2, 3))] + [
            brd(gravity_board(r, *dims(r))) for _ in range(3)] + [brd(rand_board(r, *dims(r))) for _ in range(2)],
    ),
    Problem(
        slug='winning-move', title='Project Step 16: Find the Winning Move', level=3,
        statement=RULES + '<p>Time to teach the computer to see a win. Given a position from a game in progress, work out whose turn '
                          'it is, and list every column where that player could drop a piece and win immediately.</p>',
        input='<p>The first line holds <code>R</code>, <code>C</code> and <code>K</code>, ' + BOARD_IN + '. The position comes from '
              'a real game: nobody has won yet, and the board is not full.</p>',
        output='<p>One line: the player to move, then the winning columns from left to right, or the word <code>NONE</code>.</p>',
        constraints='<p>1 ≤ R, C ≤ 9; 2 ≤ K ≤ 9.</p>',
        examples=[('4 4 3\n....\n....\nXXO.\nXOO.\n', 'X 1 3\n', 'Column 1 makes three down; column 3 lands on row 2 and completes a '
                                                            'diagonal with the X pieces at row 3 column 2 and row 4 column 1.'),
                  ('3 3 3\n...\n...\nX..\n', 'O NONE\n')],
        hint='<p>Try each move for real: drop the piece, ask <code>wins_at</code>, then put the cell back to <code>\'.\'</code> '
             'before trying the next column.</p>',
        solution=LAND_PY + WIN_PY + r'''
R, C, K = map(int, input().split())
board = [list(input()) for _ in range(R)]
x = sum(row.count('X') for row in board)
o = sum(row.count('O') for row in board)
if x == o:
    p = 'X'
else:
    p = 'O'
winners = []
for c in range(C):
    r = landing_row(board, c)
    if r != -1:
        board[r][c] = p
        if wins_at(board, r, c, K):
            winners.append(c + 1)
        board[r][c] = '.'
if winners:
    print(p, *winners)
else:
    print(p, 'NONE')
''',
        alt=ALT_CORE + r'''
import copy
R, C, K = map(int, input().split())
b = [list(input()) for _ in range(R)]
flat = ''.join(''.join(row) for row in b)
p = 'X' if flat.count('X') == flat.count('O') else 'O'
w = []
for c in range(C):
    i = land(b, c)
    if i >= 0:
        nb = copy.deepcopy(b)
        nb[i][c] = p
        if line_through(nb, i, c, K):
            w.append(str(c + 1))
print(p, ' '.join(w) if w else 'NONE')
''',
        tests=lambda r: [brd(from_rows('.'), 2), brd(from_rows('.', 'X'), 2), brd(from_rows('..', 'X.'), 2), brd(from_rows('...', 'OX.', 'XO.'), 3)] + [
            brd(b, K) for K, bs in [
                (4, pick_positions(r, {0: 2, 1: 2, 2: 2}, lambda b: win_count_kind(b, 4), lambda: position(r, 6, 7, 4, lo=8, centre=0.4))),
                (3, pick_positions(r, {0: 1, 1: 1, 2: 1}, lambda b: win_count_kind(b, 3), lambda: position(r, 4, 6, 3, lo=3, centre=0.3))),
                (5, pick_positions(r, {1: 1, 2: 1}, lambda b: win_count_kind(b, 5), lambda: position(r, 9, 9, 5, lo=20, centre=0.5)))] for b in bs],
    ),
    Problem(
        slug='block-it', title='Project Step 17: Block!', level=3,
        statement=RULES + '<p>Seeing your own win is half of it; you also have to see your opponent\'s. For the player to move:</p>'
                          '<ul><li>If they can win immediately, print <code>WIN c</code> with the leftmost winning column.</li>'
                          '<li>Otherwise, find every column where the <em>opponent</em> would win immediately if they could drop '
                          'there next. If there are any, print <code>BLOCK</code> and those columns from left to right.</li>'
                          '<li>Otherwise print <code>SAFE</code>.</li></ul>',
        input='<p>The first line holds <code>R</code>, <code>C</code> and <code>K</code>, ' + BOARD_IN + '. The position comes from '
              'a real game: nobody has won yet, and the board is not full.</p>',
        output='<p>One line, as described.</p>',
        constraints='<p>1 ≤ R, C ≤ 9; 2 ≤ K ≤ 9.</p>',
        examples=[('4 4 3\n....\n....\n.X..\n.XO.\n', 'BLOCK 2\n', 'O is to move, and X threatens three down in column 2.'),
                  ('4 4 3\n....\n....\nXXO.\nXOO.\n', 'WIN 1\n'),
                  ('3 4 3\n....\n....\n.XO.\n', 'SAFE\n')],
        hint='<p>"Where would the opponent win?" is the same question as in the previous step, asked for the other player. Write '
             'one function <code>wins_if_dropped(board, c, p, K)</code> and use it for both.</p>',
        solution=LAND_PY + WIN_PY + TRY_PY + r'''
R, C, K = map(int, input().split())
board = [list(input()) for _ in range(R)]
p = to_move(board)
q = other(p)
mine = [c + 1 for c in range(C) if wins_if_dropped(board, c, p, K)]
theirs = [c + 1 for c in range(C) if wins_if_dropped(board, c, q, K)]
if mine:
    print('WIN', mine[0])
elif theirs:
    print('BLOCK', *theirs)
else:
    print('SAFE')
''',
        alt=ALT_CORE + r'''
R, C, K = map(int, input().split())
b = [list(input()) for _ in range(R)]
s = ''.join(map(''.join, b))
p = 'X' if s.count('X') == s.count('O') else 'O'
q = 'O' if p == 'X' else 'X'

def winners(who):
    out = []
    for c in range(C):
        i = land(b, c)
        if i >= 0:
            b[i][c] = who
            if line_through(b, i, c, K):
                out.append(c + 1)
            b[i][c] = '.'
    return out

w = winners(p)
if w:
    print(f'WIN {w[0]}')
else:
    t = winners(q)
    print('BLOCK ' + ' '.join(map(str, t)) if t else 'SAFE')
''',
        explanation='<p>When the opponent has two different winning columns you can only block one of them, so the position is lost '
                    'unless you can win first. That is why winning is checked before blocking.</p>',
        tests=lambda r: [brd(from_rows('.'), 2), brd(from_rows('.', 'X'), 2), brd(from_rows('...', '...', 'X.O'), 2)] + [
            brd(b, K) for K, bs in [(4, pick_positions(r, {'win': 2, 'block1': 2, 'block2': 1, 'safe': 1}, lambda b: block_kind(b, 4),
                                                          lambda: position(r, 6, 7, 4, lo=8, centre=0.4))),
                                    (3, pick_positions(r, {'win': 1, 'block1': 1, 'block2': 1}, lambda b: block_kind(b, 3),
                                                       lambda: position(r, 5, 6, 3, lo=3, centre=0.3)))] for b in bs],
    ),
]


def tiny_case(r, R, C, K, empties):
    while True:
        moves, b, win = random_game(r, R, C, K, upto=R * C - empties)
        if win is None:
            return brd(b, K)


PROBLEMS += [
    Problem(
        slug='smart-move', title='Project Step 18: A Computer Player', level=3,
        statement=RULES + '<p>Put the last two steps together into a computer player. For the player to move, choose a column '
                          'with these rules, in this order:</p>'
                          '<ol><li><strong>Win:</strong> if some column wins immediately, play the leftmost such column.</li>'
                          '<li><strong>Block:</strong> otherwise, if the opponent could win immediately in some column, play the '
                          'leftmost such column.</li>'
                          '<li><strong>Stay safe:</strong> otherwise, go through the legal columns <em>centre first</em> (as in '
                          'step 5: closest to the centre first, the left one first on a tie) and play the first column that is '
                          '<em>safe</em>: after your piece lands, the opponent has no move that wins immediately.</li>'
                          '<li>If no column is safe, play the first legal column in centre-first order.</li></ol>',
        input='<p>The first line holds <code>R</code>, <code>C</code> and <code>K</code>, ' + BOARD_IN + '. The position comes from '
              'a real game: nobody has won yet, and the board is not full.</p>',
        output='<p>The chosen column.</p>',
        constraints='<p>1 ≤ R, C ≤ 9; 2 ≤ K ≤ 9.</p>',
        examples=[('4 4 3\n....\n....\n.X..\n.XO.\n', '2\n', 'O cannot win, but X threatens column 2, so O blocks.'),
                  ('3 4 3\n....\n..X.\nXOOX\n', '3\n',
                   'Nobody can win at once. In centre-first order column 2 comes first, but it is not safe: O would land in row 2 '
                   'and X could drop on top of it (row 1, column 2), completing the diagonal down to the bottom right corner. '
                   'Column 3 is safe.'),
                  ('2 3 3\n...\n...\n', '2\n')],
        hint='<p>Write <code>choose(board, p, K)</code> as four short loops, one per rule, each ending with <code>return</code>. '
             'Testing a move for safety is: drop it, ask "can the opponent win in any column now?", then take it back.</p>',
        solution=LAND_PY + WIN_PY + TRY_PY + CHOOSE_PY + r'''
R, C, K = map(int, input().split())
board = [list(input()) for _ in range(R)]
print(choose(board, to_move(board), K) + 1)
''',
        alt=ALT_CORE + r'''
import copy
R, C, K = map(int, input().split())
b = [list(input()) for _ in range(R)]
s = ''.join(map(''.join, b))
p = 'X' if s.count('X') == s.count('O') else 'O'
q = 'O' if p == 'X' else 'X'

def after(board, c, who):
    i = land(board, c)
    if i < 0:
        return None, False
    nb = copy.deepcopy(board)
    nb[i][c] = who
    return nb, line_through(nb, i, c, K)

legal = [c for c in range(C) if b[0][c] == '.']
centre = sorted(legal, key=lambda c: (abs(2 * c - C + 1), c))
pick = next((c for c in legal if after(b, c, p)[1]), None)
if pick is None:
    pick = next((c for c in legal if after(b, c, q)[1]), None)
if pick is None:
    for c in centre:
        nb = after(b, c, p)[0]
        if not any(after(nb, d, q)[1] for d in range(C)):
            pick = c
            break
if pick is None:
    pick = centre[0]
print(pick + 1)
''',
        tests=lambda r: [brd(from_rows('.'), 2), brd(from_rows('.', 'X'), 2), brd(from_rows('...', 'OX.', 'XO.'), 3),
                         brd(from_rows('....', '....', '....'), 4)] + [
            brd(b, K) for K, bs in [
                (4, pick_positions(r, {'win': 1, 'block1': 1, 'block2': 1, 'centre': 1, 'skip': 2, 'nosafe': 1}, lambda b: smart_kind(b, 4),
                                   lambda: position(r, 6, 7, 4, lo=6, centre=0.4))),
                (3, pick_positions(r, {'centre': 1, 'skip': 2, 'nosafe': 1}, lambda b: smart_kind(b, 3),
                                   lambda: position(r, 4, 5, 3, lo=3, centre=0.3)))] for b in bs],
    ),
    Problem(
        slug='computer-vs-computer', title='Project Step 19: Computer Against Computer', level=3,
        statement=RULES + '<p>Let your computer player from the previous step play against itself! Start from an empty board. Both X '
                          'and O choose every move with exactly the same four rules (win, block, stay safe centre-first, otherwise '
                          'centre-first). Play until somebody wins or the board is full.</p>',
        input='<p>One line with <code>R</code>, <code>C</code> and <code>K</code>.</p>',
        output='<p>The moves of the game on one line (separated by single spaces), then the final board in the <code>show</code> '
               'format, then <code>X wins on move t</code>, <code>O wins on move t</code> or <code>Draw</code>.</p>',
        constraints='<p>1 ≤ R, C ≤ 7; 2 ≤ K ≤ 7.</p>',
        examples=[('3 3 3\n', '2 2 2 1 1 1 3 3 3\nO X X\nX O O\nO X X\n-----\n1 2 3\nDraw\n')],
        hint='<p>This is the turn loop of tutorial section 9 with <code>choose</code> instead of a list of moves. Check the speed: '
             'after each drop, only test lines through the new piece.</p>',
        solution=LAND_PY + WIN_PY + TRY_PY + CHOOSE_PY + SHOW_PY + r'''
R, C, K = map(int, input().split())
board = [['.'] * C for _ in range(R)]
moves = []
p = 'X'
result = 'Draw'
for t in range(R * C):
    c = choose(board, p, K)
    r = landing_row(board, c)
    board[r][c] = p
    moves.append(c + 1)
    if wins_at(board, r, c, K):
        result = f'{p} wins on move {t + 1}'
        break
    p = other(p)
print(*moves)
show(board)
print(result)
''',
        alt=ALT_CORE + r'''
R, C, K = map(int, input().split())
b = [['.'] * C for _ in range(R)]

def wins_in(c, who):
    i = land(b, c)
    if i < 0:
        return False
    b[i][c] = who
    w = line_through(b, i, c, K)
    b[i][c] = '.'
    return w

def pick(p):
    q = 'O' if p == 'X' else 'X'
    legal = [c for c in range(C) if b[0][c] == '.']
    for who in (p, q):
        for c in legal:
            if wins_in(c, who):
                return c
    centre = sorted(legal, key=lambda c: (abs(2 * c - C + 1), c))
    for c in centre:
        i = land(b, c)
        b[i][c] = p
        bad = any(wins_in(d, q) for d in range(C))
        b[i][c] = '.'
        if not bad:
            return c
    return centre[0]

mv, res = [], 'Draw'
for t in range(R * C):
    p = 'XO'[t % 2]
    c = pick(p)
    i = land(b, c)
    b[i][c] = p
    mv.append(str(c + 1))
    if line_through(b, i, c, K):
        res = f'{p} wins on move {t + 1}'
        break
print(' '.join(mv))
for row in b:
    print(' '.join(row))
print('-' * (2 * C - 1))
print(' '.join(str(c) for c in range(1, C + 1)))
print(res)
''',
        tests=['1 1 2', '1 7 2', '7 1 3', '2 2 2', '3 3 2', '4 4 3', '6 7 4', '7 7 4', '5 6 4', '7 7 7', '4 5 3', '6 6 5'],
    ),
    Problem(
        slug='tournament-night', title='Project Step 20: Tournament Night', level=3,
        statement=RULES + '<p>Two friends play a whole evening of games and you keep the score. The first friend plays X (and so moves '
                          'first) in games 1, 3, 5, …; the second friend plays X in games 2, 4, 6, …. Replay every game and report '
                          'who won it, then the totals and the champion of the night.</p>',
        input='<p>The first line holds <code>R</code>, <code>C</code> and <code>K</code>. The second holds the two names. The third '
              'holds <code>g</code>, and each of the next <code>g</code> lines holds the moves of one game. All moves are legal, and '
              'a line never continues after its game has ended (it may stop early: an unfinished game).</p>',
        output='<p>For every game, <code>Game i: NAME wins</code>, <code>Game i: draw</code> or <code>Game i: unfinished</code>. Then '
               'a line with the first name, their number of wins, the second name, their number of wins, <code>draws</code> and '
               'the number of draws. Finally the name of the friend with more wins, or <code>TIE</code>.</p>',
        constraints='<p>1 ≤ R, C ≤ 9; 2 ≤ K ≤ 9; 1 ≤ g ≤ 20; names are 1 to 10 letters and different.</p>',
        examples=[('3 3 3\nAnn Ben\n3\n1 2 1 2 1\n1 1 2 2 3\n2 2 2 1 1 1 3 3 3\n',
                   'Game 1: Ann wins\nGame 2: Ben wins\nGame 3: draw\nAnn 1 Ben 1 draws 1\nTIE\n',
                   'In game 1 Ann is X and makes three down in column 1. In game 2 Ben is X and completes the bottom row.')],
        hint='<p>Write <code>play(R, C, K, moves)</code> that replays one game and returns <code>\'X\'</code>, <code>\'O\'</code>, '
             '<code>\'draw\'</code> or <code>\'unfinished\'</code>. Then the main loop only has to turn X and O into names.</p>',
        solution=LAND_PY + WIN_PY + r'''
def play(R, C, K, moves):
    board = [['.'] * C for _ in range(R)]
    player = 'X'
    for t in range(len(moves)):
        c = moves[t] - 1
        r = landing_row(board, c)
        board[r][c] = player
        if wins_at(board, r, c, K):
            return player
        if t + 1 == R * C:
            return 'draw'
        player = 'O' if player == 'X' else 'X'
    return 'unfinished'

R, C, K = map(int, input().split())
names = input().split()
g = int(input())
wins = [0, 0]
draws = 0
for i in range(g):
    moves = list(map(int, input().split()))
    result = play(R, C, K, moves)
    if i % 2 == 0:
        x_player = 0
    else:
        x_player = 1
    if result == 'X' or result == 'O':
        winner = x_player if result == 'X' else 1 - x_player
        wins[winner] += 1
        print(f'Game {i + 1}: {names[winner]} wins')
    else:
        if result == 'draw':
            draws += 1
        print(f'Game {i + 1}: {result}')
print(names[0], wins[0], names[1], wins[1], 'draws', draws)
if wins[0] > wins[1]:
    print(names[0])
elif wins[1] > wins[0]:
    print(names[1])
else:
    print('TIE')
''',
        alt=ALT_CORE + r'''
R, C, K = map(int, input().split())
a, b2 = input().split()
g = int(input())
score = {a: 0, b2: 0}
dr = 0
for i in range(1, g + 1):
    mv = list(map(int, input().split()))
    xs, os_ = (a, b2) if i % 2 else (b2, a)
    b = [['.'] * C for _ in range(R)]
    res = 'unfinished'
    for t, c in enumerate(mv):
        j = land(b, c - 1)
        b[j][c - 1] = 'XO'[t % 2]
        if line_through(b, j, c - 1, K):
            res = (xs, os_)[t % 2]
            break
        if t == R * C - 1:
            res = 'draw'
    if res in score:
        score[res] += 1
        print(f'Game {i}: {res} wins')
    else:
        dr += res == 'draw'
        print(f'Game {i}: {res}')
print(f'{a} {score[a]} {b2} {score[b2]} draws {dr}')
print(a if score[a] > score[b2] else b2 if score[b2] > score[a] else 'TIE')
''',
        tests=lambda r: [lines('1 1 2', 'Al Bo', 1, 1), lines('1 2 2', 'Al Bo', 2, '1 2', '2'), lines('2 1 2', 'Zed Amy', 1, '1 1')] + [
            tourney_case(r, R, C, K, g, names) for R, C, K, g, names in
            [(6, 7, 4, 5, ['Mia', 'Leo']), (6, 7, 4, 20, ['Sam', 'Kai']), (3, 3, 3, 8, ['Ann', 'Ben']), (4, 4, 3, 10, ['Ivy', 'Max']),
             (2, 2, 3, 4, ['Tom', 'Uma']), (5, 5, 4, 12, ['Noor', 'Eli']), (9, 9, 5, 6, ['Ola', 'Raj'])]],
    ),
    Problem(
        slug='win-in-two', title='Project Step 21: Win in Two', level=3,
        statement=RULES + '<p>A <em>double threat</em> is the strongest trick in the game: a move after which the opponent cannot '
                          'stop you. For the player <code>P</code> to move:</p>'
                          '<ul><li>If <code>P</code> can win immediately, print <code>WIN NOW c</code> with the leftmost winning '
                          'column.</li>'
                          '<li>Otherwise, call a column <code>c</code> a <em>win in two</em> if, after <code>P</code> plays '
                          '<code>c</code>, the opponent has at least one legal move, and <em>every</em> legal reply of the opponent '
                          'both fails to win and leaves <code>P</code> a move that wins immediately. Print <code>WIN IN TWO c</code> '
                          'with the leftmost such column.</li>'
                          '<li>Otherwise print <code>NO</code>.</li></ul>',
        input='<p>The first line holds <code>R</code>, <code>C</code> and <code>K</code>, ' + BOARD_IN + '. The position comes from '
              'a real game: nobody has won yet, and the board is not full.</p>',
        output='<p>One line, as described.</p>',
        constraints='<p>1 ≤ R, C ≤ 7; 2 ≤ K ≤ 7.</p>',
        examples=[('3 5 3\n..X..\n..O..\n..XO.\n', 'WIN IN TWO 1\n',
                   'X plays column 1 and now threatens column 2 to complete the bottom row. If O blocks there, O lands in the '
                   'bottom row and X drops on top of it, completing the diagonal from the bottom left corner to the top of column 3. '
                   'Any other reply lets X finish the bottom row.'),
                  ('3 4 3\n....\nO...\nXX.O\n', 'WIN NOW 3\n'),
                  ('3 3 3\n...\n...\nX..\n', 'NO\n')],
        hint='<p>Three loops inside each other: your move <code>c</code>, then every reply <code>d</code>, then "do I have a winning '
             'move now?". Use the try-and-take-back trick at each level, and stop a loop early as soon as the answer is known.</p>',
        solution=LAND_PY + WIN_PY + TRY_PY + r'''
def win_in_two(board, c, p, K):
    C = len(board[0])
    q = other(p)
    r = landing_row(board, c)
    if r == -1:
        return False
    board[r][c] = p
    replies = [d for d in range(C) if board[0][d] == '.']
    good = len(replies) > 0
    for d in replies:
        r2 = landing_row(board, d)
        board[r2][d] = q
        if wins_at(board, r2, d, K):
            good = False
        else:
            can_win = False
            for e in range(C):
                if wins_if_dropped(board, e, p, K):
                    can_win = True
            if not can_win:
                good = False
        board[r2][d] = '.'
        if not good:
            break
    board[r][c] = '.'
    return good

R, C, K = map(int, input().split())
board = [list(input()) for _ in range(R)]
p = to_move(board)
now = [c for c in range(C) if wins_if_dropped(board, c, p, K)]
two = [c for c in range(C) if win_in_two(board, c, p, K)]
if now:
    print('WIN NOW', now[0] + 1)
elif two:
    print('WIN IN TWO', two[0] + 1)
else:
    print('NO')
''',
        alt=ALT_CORE + r'''
import copy
R, C, K = map(int, input().split())
b = [list(input()) for _ in range(R)]
s = ''.join(map(''.join, b))
p = 'X' if s.count('X') == s.count('O') else 'O'
q = 'O' if p == 'X' else 'X'

def children(board, who):
    out = []
    for c in range(C):
        i = land(board, c)
        if i >= 0:
            nb = copy.deepcopy(board)
            nb[i][c] = who
            out.append((c, nb, line_through(nb, i, c, K)))
    return out

ans = 'NO'
first = children(b, p)
w = [c for c, nb, won in first if won]
if w:
    ans = f'WIN NOW {w[0] + 1}'
else:
    for c, nb, _ in first:
        rep = children(nb, q)
        if rep and all(not won and any(x for _, _, x in children(nb2, p)) for _, nb2, won in rep):
            ans = f'WIN IN TWO {c + 1}'
            break
print(ans)
''',
        explanation='<p>"Every reply" is the key word. A move that creates two threats is useless if the opponent can win first, and '
                    'a move whose only reply fills the board gives nothing at all, which is why the opponent must have a legal move.</p>',
        tests=lambda r: [brd(from_rows('.'), 2), brd(from_rows('..'), 2), brd(from_rows('...', 'X.O'), 2), brd(from_rows('.....', '.....', '.XXO.'), 3)] + [
            brd(b, K) for K, bs in [
                (4, pick_positions(r, {'two': 3, 'no': 2, 'now': 1}, lambda b: w2_kind(b, 4), lambda: position(r, 6, 7, 4, lo=6, centre=0.5))),
                (3, pick_positions(r, {'two': 2, 'no': 1, 'now': 1}, lambda b: w2_kind(b, 3), lambda: position(r, 4, 5, 3, lo=2, centre=0.3))),
                (5, pick_positions(r, {'two': 1, 'no': 1}, lambda b: w2_kind(b, 5), lambda: position(r, 7, 7, 5, lo=10, centre=0.5)))] for b in bs],
    ),
    Problem(
        slug='tiny-board', title='Project Step 22: Perfect Play on a Tiny Board', level=3,
        statement=RULES + '<p>When only a few cells are left, the computer can look at <em>every</em> way the game could continue '
                          'and find out who wins if both players play perfectly. The player to move wins if they have a move that '
                          'either wins at once or leaves the opponent in a losing position. If they cannot win, they settle for a '
                          'draw if any move leads to one. A full board with no line is a draw.</p>'
                          '<p>Who wins this position with perfect play?</p>',
        input='<p>The first line holds <code>R</code>, <code>C</code> and <code>K</code>, ' + BOARD_IN + '. The position comes from '
              'a real game and nobody has won yet.</p>',
        output='<p><code>X</code>, <code>O</code> or <code>DRAW</code>.</p>',
        constraints='<p>1 ≤ R, C ≤ 5; 2 ≤ K ≤ 5; at most 10 cells are empty.</p>',
        examples=[('3 3 3\n...\n...\n...\n', 'DRAW\n', 'On an empty 3 × 3 board with perfect play, nobody can force three in a row.'),
                  ('2 4 3\n....\n.XO.\n', 'DRAW\n'),
                  ('3 3 3\n...\nOO.\nXX.\n', 'X\n', 'X simply plays column 3 and completes the bottom row.'),
                  ('3 4 3\n....\n....\nXOOX\n', 'X\n', 'X has no immediate win, but whatever O does, X can force one.')],
        hint='<p>Write <code>outcome(board, p)</code> returning +1 if <code>p</code> (to move) can force a win, 0 for a draw, −1 for a '
             'loss. For each legal move: if it wins, that move is worth +1; otherwise it is worth <code>-outcome(board, other)</code>, '
             'because the opponent\'s best result is your worst. The function calls itself, exactly like the example at the end of '
             'the tutorial.</p>',
        solution=LAND_PY + WIN_PY + r'''
def other(p):
    return 'O' if p == 'X' else 'X'

def outcome(board, p, K):
    """+1 if p, to move, can force a win; 0 for a draw; -1 if p loses."""
    best = -2
    for c in range(len(board[0])):
        r = landing_row(board, c)
        if r == -1:
            continue
        board[r][c] = p
        if wins_at(board, r, c, K):
            value = 1
        else:
            value = -outcome(board, other(p), K)
        board[r][c] = '.'
        best = max(best, value)
        if best == 1:
            break
    if best == -2:
        return 0
    return best

R, C, K = map(int, input().split())
board = [list(input()) for _ in range(R)]
x = sum(row.count('X') for row in board)
o = sum(row.count('O') for row in board)
p = 'X' if x == o else 'O'
v = outcome(board, p, K)
if v == 0:
    print('DRAW')
elif v == 1:
    print(p)
else:
    print(other(p))
''',
        alt=ALT_CORE + r'''
R, C, K = map(int, input().split())
b = [list(input()) for _ in range(R)]
memo = {}

def solve(p):
    key = ''.join(map(''.join, b))
    if key in memo:
        return memo[key]
    q = 'O' if p == 'X' else 'X'
    results = []
    for c in range(C):
        i = land(b, c)
        if i < 0:
            continue
        b[i][c] = p
        results.append(p if line_through(b, i, c, K) else solve(q))
        b[i][c] = '.'
    if not results:
        ans = 'DRAW'
    elif p in results:
        ans = p
    elif 'DRAW' in results:
        ans = 'DRAW'
    else:
        ans = q
    memo[key] = ans
    return ans

s = ''.join(map(''.join, b))
print(solve('X' if s.count('X') == s.count('O') else 'O'))
''',
        explanation='<p>The second solution remembers every position it has already solved (in a dictionary keyed by the board as a '
                    'string), so a position reached by two different move orders is only worked out once. On bigger boards that '
                    'makes an enormous difference.</p>',
        tests=lambda r: [brd(from_rows('.'), 2), brd(from_rows('X'), 2), brd(from_rows('.', '.'), 2), brd(from_rows('..'), 2),
                         brd(from_rows('....'), 3), brd(new_board(3, 3), 3), brd(new_board(2, 4), 3), brd(new_board(3, 3), 2)] + [
            tiny_case(r, R, C, K, e) for R, C, K, e in
            [(3, 4, 3, 9), (3, 4, 3, 10), (4, 4, 3, 10), (4, 4, 4, 10), (5, 5, 4, 10), (4, 5, 3, 10), (2, 5, 3, 10), (5, 3, 3, 8),
             (4, 4, 3, 7), (5, 5, 3, 10)]],
    ),
    Problem(
        slug='the-referee', title='Project Finale: The Referee', level=3,
        statement=RULES + '<p>The last step: a referee who runs a whole game and keeps everybody honest. Each line of the input is a '
                          'move attempt: a player\'s letter and a column. The referee checks every attempt, in this order:</p>'
                          '<ol><li>If the game is already over: <code>i: rejected, the game is over</code>.</li>'
                          '<li>If it is not that player\'s turn: <code>i: rejected, it is P\'s turn</code> (with the right player).</li>'
                          '<li>If the column does not exist: <code>i: rejected, there is no column c</code>.</li>'
                          '<li>If the column is full: <code>i: rejected, column c is full</code>.</li></ol>'
                          '<p>A rejected attempt changes nothing; the same player is still to move. Otherwise the piece is dropped and '
                          'the referee announces <code>i: P plays column c</code>, adding <code> and wins</code> if it completes a line '
                          'of <code>K</code>, or <code>, the board is full</code> if it fills the board without winning. Here '
                          '<code>i</code> is the number of the attempt, counting from 1.</p>'
                          '<p>At the end the referee shows the board and the result.</p>',
        input='<p>The first line holds <code>R</code>, <code>C</code> and <code>K</code>. The second holds <code>n</code>, and each of '
              'the next <code>n</code> lines holds an attempt: <code>X</code> or <code>O</code>, then a whole number.</p>',
        output='<p><code>n</code> announcement lines, then ' + SHOW_OUT + ', then one of <code>Result: X wins</code>, '
               '<code>Result: O wins</code>, <code>Result: draw</code> or <code>Result: unfinished, P to move</code>.</p>',
        constraints='<p>1 ≤ R, C ≤ 9; 2 ≤ K ≤ 9; 1 ≤ n ≤ 120; columns are between −5 and 15.</p>',
        examples=[('3 4 3\n10\nX 2\nX 3\nO 3\nX 5\nX 3\nO 4\nX 1\nO 4\nX 4\nO 1\n',
                   '1: X plays column 2\n2: rejected, it is O\'s turn\n3: O plays column 3\n4: rejected, there is no column 5\n'
                   '5: X plays column 3\n6: O plays column 4\n7: X plays column 1\n8: O plays column 4\n'
                   '9: X plays column 4 and wins\n10: rejected, the game is over\n'
                   '. . . X\n. . X O\nX X O O\n-------\n1 2 3 4\nResult: X wins\n',
                   'Attempt 2 is X trying to move twice; attempt 4 names a column that does not exist. Attempt 9 completes the '
                   'diagonal from row 3, column 2 up to row 1, column 4.'),
                  ('2 2 3\n5\nX 1\nO 1\nX 1\nX 2\nO 2\n', '1: X plays column 1\n2: O plays column 1\n3: rejected, column 1 is full\n'
                   '4: X plays column 2\n5: O plays column 2, the board is full\nO O\nX X\n---\n1 2\nResult: draw\n'),
                  ('3 3 3\n2\nO 1\nX 2\n', '1: rejected, it is X\'s turn\n2: X plays column 2\n. . .\n. . .\n. X .\n-----\n1 2 3\n'
                   'Result: unfinished, O to move\n')],
        hint='<p>You already have every piece: <code>landing_row</code>, <code>wins_at</code>, <code>show</code> and the turn loop. '
             'Keep the state in three variables: the board, whose turn it is, and the result so far (<code>None</code> while the '
             'game is on). Count placed pieces to know when the board is full.</p>',
        solution=LAND_PY + WIN_PY + SHOW_PY + r'''
def check(board, attempt_player, c, player, result):
    """Return the reason the attempt is rejected, or '' if it is legal."""
    C = len(board[0])
    if result is not None:
        return 'the game is over'
    if attempt_player != player:
        return f"it is {player}'s turn"
    if c < 1 or c > C:
        return f'there is no column {c}'
    if landing_row(board, c - 1) == -1:
        return f'column {c} is full'
    return ''

R, C, K = map(int, input().split())
n = int(input())
board = [['.'] * C for _ in range(R)]
player = 'X'
result = None
placed = 0
for i in range(1, n + 1):
    parts = input().split()
    who, c = parts[0], int(parts[1])
    reason = check(board, who, c, player, result)
    if reason:
        print(f'{i}: rejected, {reason}')
        continue
    r = landing_row(board, c - 1)
    board[r][c - 1] = player
    placed += 1
    if wins_at(board, r, c - 1, K):
        result = player + ' wins'
        print(f'{i}: {player} plays column {c} and wins')
    elif placed == R * C:
        result = 'draw'
        print(f'{i}: {player} plays column {c}, the board is full')
    else:
        print(f'{i}: {player} plays column {c}')
    player = 'O' if player == 'X' else 'X'
show(board)
if result is None:
    print(f'Result: unfinished, {player} to move')
else:
    print('Result: ' + result)
''',
        alt=ALT_CORE + r'''
import sys
data = sys.stdin.read().split()
R, C, K, n = map(int, data[:4])
b = [['.'] * C for _ in range(R)]
turn, over, res, cnt = 0, False, '', 0
out = []
for i in range(1, n + 1):
    who, c = data[2 + 2 * i], int(data[3 + 2 * i])
    p = 'XO'[turn]
    if over:
        out.append(f'{i}: rejected, the game is over')
    elif who != p:
        out.append(f"{i}: rejected, it is {p}'s turn")
    elif not 1 <= c <= C:
        out.append(f'{i}: rejected, there is no column {c}')
    elif land(b, c - 1) < 0:
        out.append(f'{i}: rejected, column {c} is full')
    else:
        j = land(b, c - 1)
        b[j][c - 1] = p
        cnt += 1
        msg = f'{i}: {p} plays column {c}'
        if line_through(b, j, c - 1, K):
            msg += ' and wins'
            over, res = True, f'{p} wins'
        elif cnt == R * C:
            msg += ', the board is full'
            over, res = True, 'draw'
        out.append(msg)
        turn = 1 - turn
for row in b:
    out.append(' '.join(row))
out.append('-' * (2 * C - 1))
out.append(' '.join(str(k) for k in range(1, C + 1)))
out.append('Result: ' + (res if over else f"unfinished, {'XO'[turn]} to move"))
print('\n'.join(out))
''',
        explanation='<p>This is the whole project in one program: input and state at the top, one function for the rules of a legal '
                    'move, the turn loop, and the output. If your referee goes wrong, test its pieces one by one with the earlier '
                    'steps, each of which checks exactly one of them.</p>',
        tests=lambda r: [lines('1 1 2', 1, 'X 1'), lines('1 1 2', 2, 'O 1', 'X 0'), lines('2 1 2', 3, 'X 1', 'O 1', 'X 1'),
                         lines('1 3 2', 4, 'X 1', 'O 3', 'X 2', 'O 2')] + [
            referee_case(r, R, C, K, n, w, bd) for R, C, K, n, w, bd in
            [(6, 7, 4, 40, 0.08, 0.06), (6, 7, 4, 60, 0.05, 0.05), (6, 7, 4, 120, 0.1, 0.1), (3, 3, 3, 15, 0.1, 0.1), (2, 3, 4, 12, 0.1, 0.1),
             (9, 9, 5, 120, 0.05, 0.05), (4, 4, 3, 20, 0.2, 0.2), (5, 6, 4, 50, 0.02, 0.02)]],
    ),
]
