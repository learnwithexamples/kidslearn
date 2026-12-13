"""LearnCamp Class 7 — Functions and Scope."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / 'tools'))
from lc import Problem, lines, ints  # noqa: E402


def rl(r, n, lo, hi):
    """n random integers in [lo, hi]."""
    return [r.randint(lo, hi) for _ in range(n)]


def nl(xs):
    """The common input shape: n, then the n numbers on one line."""
    return lines(len(xs), ints(xs))


def leap(y):
    return y % 4 == 0 and (y % 100 != 0 or y % 400 == 0)


def mdays(y, m):
    if m == 2:
        return 29 if leap(y) else 28
    return 30 if m in (4, 6, 9, 11) else 31


def rdate(r, y0, y1):
    y = r.randint(y0, y1)
    m = r.randint(1, 12)
    return y, m, r.randint(1, mdays(y, m))


def word(r, lo, hi, letters='abcdefghijklmnopqrstuvwxyz'):
    return ''.join(r.choice(letters) for _ in range(r.randint(lo, hi)))


def to_roman(n):
    vals = [(1000, 'M'), (900, 'CM'), (500, 'D'), (400, 'CD'), (100, 'C'), (90, 'XC'),
            (50, 'L'), (40, 'XL'), (10, 'X'), (9, 'IX'), (5, 'V'), (4, 'IV'), (1, 'I')]
    out = ''
    for v, s in vals:
        while n >= v:
            out += s
            n -= v
    return out


def nested(r, depth):
    """A random nested list literal (as text) of small integers."""
    items = []
    for _ in range(r.randint(0, 4)):
        if depth < 6 and r.random() < 0.35:
            items.append(nested(r, depth + 1))
        else:
            items.append(str(r.randint(-20, 20)))
    return '[' + ', '.join(items) + ']'


FRIENDLY = [6, 28, 496, 8128, 220, 284, 1184, 1210, 2620, 2924, 5020, 5564, 6232, 6368, 10744, 10856, 12285, 14595,
            63020, 76084, 66928, 66992, 100485, 124155, 196724, 202444, 600392, 669688, 802725, 863835]


def luhn_make(r):
    """A random digit string; about half of them pass the Luhn check."""
    body = ''.join(r.choice('0123456789') for _ in range(r.randint(1, 18)))
    t = 0
    for i, ch in enumerate(reversed(body)):
        v = int(ch) * (2 if i % 2 == 0 else 1)
        t += v - 9 if v > 9 else v
    check = (10 - t % 10) % 10
    return body + str(check if r.random() < 0.5 else (check + r.randint(1, 9)) % 10)


def robot_case(r, n, m, k):
    g = [[r.choice('...#') for _ in range(m)] for _ in range(n)]
    i, j = r.randrange(n), r.randrange(m)
    g[i][j] = 'R'
    cmds = ''.join(r.choice('FFFLR') for _ in range(k))
    return lines(f'{n} {m}', *[''.join(row) for row in g], cmds)


def changes_case(r, k):
    """Commands for the changed-or-not problem; the list never grows past 40 items."""
    while True:
        cmds, size = [], 0
        for _ in range(k):
            c = r.choice(['add', 'add', 'add', 'wipe', 'clear', 'double', 'grow', 'bump', 'bump_copy', 'shrink'])
            if c == 'add':
                cmds.append(f'add {r.randint(-9, 9)}')
                size += 1
            else:
                cmds.append(c)
                if c == 'clear':
                    size = 0
                elif c == 'grow':
                    size *= 2
                elif c == 'shrink' and size:
                    size -= 1
            if size > 40:
                break
        else:
            return lines(len(cmds), *cmds)


CLASS = dict(
    id=7,
    title='Functions and Scope',
    blurb='Split a program into small named functions, pass values in and get answers back, and learn where each variable lives.',
    summary='''
<p>So far every program has been one long list of steps. That works for short programs, but as they grow you start
copying the same lines again and again, and it gets hard to see what each part is for. A <strong>function</strong>
gives a piece of work a name: write it once, test it once, then use it as often as you like. Good programmers
solve big problems by splitting them into small functions that each do one clear job. This class is about writing
those functions and about a question that trips everybody up at first: which variables can a function see and
change?</p>
<ul>
    <li><code>def</code>, parameters and <code>return</code>, and why a function should usually return its answer instead of printing it.</li>
    <li>Default values and keyword arguments, like <code>power(2, exp=10)</code>.</li>
    <li>Returning several values at once as a tuple, and unpacking them.</li>
    <li>Helper functions: building <code>day_of_year</code> out of <code>days_in_month</code> out of <code>is_leap</code>.</li>
    <li>Local and global variables, the <code>UnboundLocalError</code> trap, the <code>global</code> keyword, and why passing values in and returning them out is better.</li>
    <li>Lists given to a function: changing the list itself versus pointing a name at a new list.</li>
    <li>A first look at recursion: a function that calls itself on a smaller problem.</li>
    <li>Functions are values: <code>sorted(key=your_function)</code>, <code>lambda</code> and tables of functions.</li>
</ul>''',
    tutorial=[
        dict(h='Your own functions: def, parameters and return', html='''
<p>You have been using functions since the first class: <code>print</code>, <code>len</code>, <code>max</code>,
<code>sorted</code>. Now you will make your own. A function is a named recipe. <code>def</code> writes the recipe
down; nothing runs yet. Calling the function by its name with brackets runs it.</p>
<pre class="try">def area(width, height):
    return width * height

print(area(3, 4))
print(area(10, 2) + area(1, 1))
big = area(7, 7)
print(big)</pre>
<p>The names in the <code>def</code> line, <code>width</code> and <code>height</code>, are the
<strong>parameters</strong>. The values in a call, like <code>3</code> and <code>4</code>, are the
<strong>arguments</strong>; they are copied into the parameters in order. <code>return</code> hands a value back
to the caller, and the call <code>area(3, 4)</code> is then replaced by that value, so you can print it, add it or
store it.</p>
<p>A function that answers a yes/no question returns <code>True</code> or <code>False</code>, and then reads
naturally inside an <code>if</code>:</p>
<pre class="try">def is_even(n):
    return n % 2 == 0

for x in [3, 8, 11, 20]:
    if is_even(x):
        print(x, 'is even')
    else:
        print(x, 'is odd')</pre>
<p><code>return</code> also ends the function at once, even in the middle of a loop. That makes "search" functions
short: return as soon as you know the answer.</p>
<pre class="try">def is_prime(n):
    if n &lt; 2:
        return False
    d = 2
    while d * d &lt;= n:
        if n % d == 0:
            return False       # found a divisor: stop right here
        d += 1
    return True                # the loop finished, so no divisor exists

print([x for x in range(1, 30) if is_prime(x)])</pre>
<div class="lc-key">Write the <code>def</code> above the code that calls it, usually at the top of the program.
Choose a name that says what the function gives back: <code>is_prime</code>, <code>digit_sum</code>,
<code>days_in_month</code>. Then the main program reads almost like English.</div>'''),
        dict(h='return or print?', html='''
<p>The most common beginner mistake with functions is printing the answer inside the function instead of
returning it. The two look the same on the screen, but they are very different:</p>
<pre class="try">def double_print(x):
    print(x * 2)

def double_return(x):
    return x * 2

a = double_print(5)
b = double_return(5)
print('a is', a)
print('b is', b)</pre>
<p><code>double_print</code> shows 10 on the screen, but gives nothing back. A function that finishes without a
<code>return</code> gives back the special value <code>None</code> ("nothing"), so <code>a</code> is
<code>None</code>. Try to compute with it and Python complains:</p>
<pre class="try">def double_print(x):
    print(x * 2)

total = double_print(5) + 1</pre>
<table>
<tr><th></th><th><code>print</code> inside</th><th><code>return</code></th></tr>
<tr><td>shows something on the screen</td><td>yes</td><td>no (the caller decides)</td></tr>
<tr><td>the caller can use the value</td><td>no, it gets <code>None</code></td><td>yes</td></tr>
<tr><td>can be used in <code>+</code>, <code>if</code>, <code>sorted(key=…)</code></td><td>no</td><td>yes</td></tr>
</table>
<div class="lc-key">Functions that <em>work something out</em> should <code>return</code> the answer. Let the main
program do the reading of input and the printing. Then every function can be reused anywhere, and checked on its
own with a quick <code>print(f(3))</code>.</div>'''),
        dict(h='Default values and keyword arguments', html='''
<p>A parameter can have a <strong>default value</strong>. If the caller leaves that argument out, the default is
used. The caller can also name an argument with <code>name=value</code>; named (<strong>keyword</strong>)
arguments can come in any order and make calls easier to read.</p>
<pre class="try">def greet(name, greeting='Hello', mark='!'):
    return greeting + ', ' + name + mark

print(greet('Ana'))                    # both defaults used
print(greet('Ben', 'Hi'))              # greeting given by position
print(greet('Cy', mark='?'))           # skip greeting, set only mark
print(greet(mark='...', name='Dee'))   # every argument named</pre>
<p>You have already met keyword arguments: <code>print(a, b, sep='-', end='')</code> and
<code>sorted(words, key=len, reverse=True)</code>. Those are just parameters with defaults that you sometimes
choose to change.</p>
<pre class="try">def power(base, exp=2):
    result = 1
    for _ in range(exp):
        result *= base
    return result

print(power(5))          # 25: exp defaults to 2
print(power(2, 10))      # 1024
print(power(exp=3, base=4))</pre>
<div class="lc-warn">Parameters with defaults must come after the ones without: <code>def f(a, b=1)</code> is
fine, <code>def f(a=1, b)</code> is an error. In a call, positional arguments come first and keyword arguments
after them.</div>'''),
        dict(h='Giving back several values', html='''
<p>A function can return more than one value: write them after <code>return</code> separated by commas. Python
packs them into a <strong>tuple</strong>, and the caller can unpack them straight into separate names, just like
<code>a, b = b, a</code>.</p>
<pre class="try">def min_max(nums):
    lo = hi = nums[0]
    for x in nums:
        if x &lt; lo:
            lo = x
        if x &gt; hi:
            hi = x
    return lo, hi

lo, hi = min_max([4, 9, 1, 7])
print(lo, hi)
pair = min_max([5, 3])
print(pair)              # one tuple holding both values
print(pair[0], pair[1])</pre>
<p>Python's own <code>divmod(a, b)</code> works like this: it returns the quotient and the remainder together.
Here is a home-made function in the same style that turns seconds into hours, minutes and seconds:</p>
<pre class="try">def split_time(total):
    h, rest = divmod(total, 3600)
    m, s = divmod(rest, 60)
    return h, m, s

h, m, s = split_time(4000)
print(f'{h}:{m:02d}:{s:02d}')</pre>
<div class="lc-tip">When a function has to report "did it work?" as well as a result, return both:
<code>return new_balance, True</code>. The caller writes <code>balance, ok = withdraw(balance, 30)</code>.</div>'''),
        dict(h='Helpers: breaking a problem into pieces', html='''
<p>Big problems become easy when you split them into small functions that each do one job, and let the bigger
functions call the smaller ones. "What day of the year is 1 March 2024?" needs the length of every month before
March, and February's length needs the leap-year rule. So build it bottom up:</p>
<pre class="try">def is_leap(y):
    return y % 4 == 0 and (y % 100 != 0 or y % 400 == 0)

def days_in_month(y, m):
    if m == 2:
        return 29 if is_leap(y) else 28
    if m in (4, 6, 9, 11):
        return 30
    return 31

def day_of_year(y, m, d):
    total = d
    for month in range(1, m):
        total += days_in_month(y, month)
    return total

print(day_of_year(2024, 3, 1))     # 31 + 29 + 1
print(day_of_year(2023, 3, 1))     # 31 + 28 + 1
print(day_of_year(2023, 12, 31))</pre>
<p>Each function is tiny and easy to check by itself. Once <code>is_leap</code> is right, every function built on
it gets leap years right too, and if there is a bug you only have to fix it in one place.</p>
<p>You can also work top down: write the main program as if the helpers already existed, then fill them in.</p>
<pre class="try" data-input="5\\n1\\n10\\n13\\n100\\n997">def is_prime(n):
    if n &lt; 2:
        return False
    d = 2
    while d * d &lt;= n:
        if n % d == 0:
            return False
        d += 1
    return True

def next_prime(n):
    while not is_prime(n):        # the same helper, called again and again
        n += 1
    return n

q = int(input())
for _ in range(q):
    print(next_prime(int(input())))</pre>
<div class="lc-key">Signs that a piece of code wants to be a function: you are about to copy and paste it; you can
describe it in one short sentence; or the main program is getting too long to read in one go. One function, one
job.</div>'''),
        dict(h='Local and global variables', html='''
<p>Every call of a function gets its own private set of variables. Its parameters and any variable it assigns to
are <strong>local</strong>: they exist only while the function runs and are invisible outside. Variables created
in the main program are <strong>global</strong>.</p>
<pre class="try">def f():
    x = 10                 # a brand-new local x
    print('inside:', x)

x = 1
f()
print('outside:', x)       # the global x was never touched</pre>
<p>A function may <em>read</em> a global variable it does not assign to:</p>
<pre class="try">rate = 3
def cost(n):
    return n * rate        # reads the global rate

print(cost(5))</pre>
<p>Now the classic trap. This looks like it adds 1 to the global <code>count</code>, but it crashes:</p>
<pre class="try">count = 0
def add_one():
    count += 1             # UnboundLocalError!

add_one()
print(count)</pre>
<p>The rule Python follows: <strong>if a function assigns to a name anywhere inside it, that name is local in the
whole function.</strong> <code>count += 1</code> assigns, so <code>count</code> is local, and the function tries to
read the local <code>count</code> before it has a value. The keyword <code>global</code> tells Python "I mean the
global one":</p>
<pre class="try">count = 0
def add_one():
    global count
    count += 1

add_one()
add_one()
print(count)</pre>
<p>That works, but it is usually the wrong fix. A function that quietly changes globals is hard to test and hard to
reuse. The clean way is to pass the value in and return the new value out:</p>
<pre class="try">def add_one(count):
    return count + 1

count = 0
count = add_one(count)
count = add_one(count)
print(count)</pre>
<table>
<tr><th>Inside the function you…</th><th>What happens</th></tr>
<tr><td>only read <code>x</code></td><td>uses the global <code>x</code></td></tr>
<tr><td>assign <code>x = …</code> (anywhere in it)</td><td><code>x</code> is a new local; the global is untouched</td></tr>
<tr><td>write <code>x += 1</code> with no local <code>x</code> yet</td><td><code>UnboundLocalError</code></td></tr>
<tr><td>write <code>global x</code> first</td><td>assignments change the global <code>x</code></td></tr>
</table>
<div class="lc-key">Pass information <em>in</em> through parameters and get it <em>out</em> with
<code>return</code>. Reach for <code>global</code> only when you really must.</div>'''),
        dict(h='Lists given to a function: change it or replace it?', html='''
<p>When you pass a list to a function, the function does <em>not</em> get a copy. Its parameter is a second name
for the very same list. So if the function changes the list (with <code>append</code>, <code>clear</code>,
<code>sort</code>, or <code>a[i] = …</code>), the caller sees the change.</p>
<pre class="try">def add_bonus(scores):
    for i in range(len(scores)):
        scores[i] += 5          # changes the shared list

s = [70, 80, 90]
add_bonus(s)
print(s)</pre>
<p>But <em>assigning</em> to the parameter name only makes the local name point at a different list. The caller's
list is left alone:</p>
<pre class="try">def reset(scores):
    scores = []                 # local name now points at a new, empty list

def really_reset(scores):
    scores.clear()              # empties the shared list itself

s = [70, 80, 90]
reset(s)
print(s)                        # unchanged
really_reset(s)
print(s)                        # now empty</pre>
<p>Think of variables as name tags tied to objects. <code>=</code> moves a tag to another object;
<code>.append</code> and friends change the object the tag is tied to. Numbers and strings can never be changed in
place, so a function can never change the caller's number or string: it has to return a new one.</p>
<pre class="try">def bump(n):
    n += 1                      # only the local tag moves

def bumped(nums):
    return [x + 1 for x in nums]   # a new list; the old one is safe

k = 5
bump(k)
print(k)
a = [1, 2, 3]
b = bumped(a)
print(a, b)</pre>
<p>One sneaky case: for lists, <code>nums += [4]</code> changes the list in place (like <code>extend</code>), while
<code>nums = nums + [4]</code> builds a brand-new list and moves the tag.</p>
<pre class="try">def plus_equal(nums):
    nums += [4]                 # in place: the caller sees it

def plus_new(nums):
    nums = nums + [4]           # new list: the caller does not

a = [1, 2, 3]
plus_new(a)
print(a)
plus_equal(a)
print(a)</pre>
<div class="lc-warn">If a function must not spoil the caller's list, work on a copy (<code>nums[:]</code>) or build
and return a new list. The same idea explains <code>a.sort()</code> (changes <code>a</code>, returns
<code>None</code>) and <code>sorted(a)</code> (returns a new list, <code>a</code> unchanged). And never give a
parameter a list as its default value (<code>def f(x, seen=[])</code>): that one list is shared by every call.</div>'''),
        dict(h='A first look at recursion', html='''
<p>A function may call itself. That is called <strong>recursion</strong>, and it fits problems that contain a
smaller copy of themselves. For example, <code>5! = 5 × 4!</code>, and <code>4! = 4 × 3!</code>, and so on down to
<code>0! = 1</code>.</p>
<pre class="try">def factorial(n):
    if n == 0:                  # the base case: answer directly
        return 1
    return n * factorial(n - 1) # the recursive case: a smaller problem

print(factorial(5))
print([factorial(k) for k in range(8)])</pre>
<p>Every recursive function needs two parts: a <strong>base case</strong> that answers straight away, and a
<strong>recursive case</strong> that moves closer to the base case. Here is how <code>factorial(3)</code> unfolds;
each call waits for the one below it, then the answers come back up:</p>
<table>
<tr><th>call</th><th>waits for</th><th>returns</th></tr>
<tr><td><code>factorial(3)</code></td><td><code>3 * factorial(2)</code></td><td>6</td></tr>
<tr><td><code>factorial(2)</code></td><td><code>2 * factorial(1)</code></td><td>2</td></tr>
<tr><td><code>factorial(1)</code></td><td><code>1 * factorial(0)</code></td><td>1</td></tr>
<tr><td><code>factorial(0)</code></td><td>nothing (base case)</td><td>1</td></tr>
</table>
<p>The digit sum of a number is its last digit plus the digit sum of the rest:</p>
<pre class="try">def digit_sum(n):
    if n &lt; 10:
        return n
    return n % 10 + digit_sum(n // 10)

print(digit_sum(2024))
print(digit_sum(7))</pre>
<p>What happens before the recursive call happens on the way down; what comes after it happens on the way back
up:</p>
<pre class="try">def countdown(n):
    if n == 0:
        print('liftoff!')
        return
    print('down', n)
    countdown(n - 1)
    print('up', n)

countdown(3)</pre>
<div class="lc-warn">Forget the base case, or make a call that never gets closer to it, and the function calls
itself forever until Python stops it with <code>RecursionError</code>. Python allows roughly 1000 calls deep, so for
long simple chains a loop is still the better tool. Recursion will come back in later algorithms.</div>'''),
        dict(h='Functions are values too', html='''
<p>A function is a value like a number or a list. You can store it in a variable, put it in a list or dictionary,
and pass it to another function. That is exactly what <code>sorted(…, key=…)</code> does: you hand it a function,
and it calls that function on every item.</p>
<pre class="try">def vowels(w):
    return sum(1 for c in w if c in 'aeiou')

words = ['sky', 'banana', 'tree', 'idea', 'cat']
print(sorted(words, key=vowels))                    # fewest vowels first
print(sorted(words, key=lambda w: (-vowels(w), w))) # most first, ties A to Z</pre>
<p><code>lambda x: …</code> is a small function with no name, handy for a one-line key. Use <code>def</code> for
anything longer, and give it a good name. Notice <code>key=vowels</code> has no brackets: you are passing the
function itself, not calling it.</p>
<p>A dictionary of functions lets the input choose what to do, without a long <code>if</code>/<code>elif</code>
chain:</p>
<pre class="try" data-input="7\\ndouble square inc double">def double(x):
    return x * 2

def square(x):
    return x * x

ops = {'double': double, 'square': square, 'inc': lambda x: x + 1}
x = int(input())
for name in input().split():
    x = ops[name](x)
    print(name, '->', x)</pre>
<p>And a function can take a function as a parameter:</p>
<pre class="try">def apply_twice(f, x):
    return f(f(x))

print(apply_twice(lambda n: n * 10, 3))
print(apply_twice(str.upper, 'hi'))</pre>
<div class="lc-key"><code>key=f</code> passes the function. <code>key=f()</code> would call it with no arguments
right away, which is an error. Brackets mean "run it now".</div>'''),
    ],
)

# ── Problems ─────────────────────────────────────────────────────────────
PROBLEMS = [
    # ── Level 1 ──────────────────────────────────────────────────────────
    Problem(
        slug='rectangle-helpers', title='Rectangle Helpers', level=1,
        statement='''<p>Write two small functions and use them for every rectangle in the input:</p>
<pre>def area(w, h):
    ...   # return the area

def perimeter(w, h):
    ...   # return the distance all the way round</pre>
<p>For each rectangle print its area and its perimeter. At the end, print the total area of all the rectangles.</p>''',
        input='<p>The first line holds <code>n</code>. Each of the next <code>n</code> lines holds a width <code>w</code> and a height <code>h</code>.</p>',
        output='<p><code>n</code> lines, each with the area and the perimeter of one rectangle, then one more line with the total area.</p>',
        constraints='<p>1 ≤ n ≤ 100; 1 ≤ w, h ≤ 1000.</p>',
        examples=[('3\n3 4\n10 1\n5 5\n', '12 14\n10 22\n25 20\n47\n')],
        hint='<p>The main program reads each line, calls both functions and prints what they <em>return</em>. Keep a running total of the areas.</p>',
        solution=r'''
def area(w, h):
    return w * h

def perimeter(w, h):
    return 2 * (w + h)

n = int(input())
total = 0
for _ in range(n):
    w, h = map(int, input().split())
    print(area(w, h), perimeter(w, h))
    total += area(w, h)
print(total)
''',
        alt=r'''
import sys
d = list(map(int, sys.stdin.read().split()))
n = d[0]
rects = [(d[1 + 2 * i], d[2 + 2 * i]) for i in range(n)]
for w, h in rects:
    print(w * h, w + w + h + h)
print(sum(w * h for w, h in rects))
''',
        tests=lambda r: [lines(1, '1 1'), lines(1, '1000 1000'), lines(2, '1 1000', '1000 1')] + [
            (lambda n: lines(n, *[f'{r.randint(1, 1000)} {r.randint(1, 1000)}' for _ in range(n)]))(r.randint(1, 100)) for _ in range(6)],
    ),
    Problem(
        slug='biggest-of-three', title='Biggest of Three, Built from Two', level=1,
        statement='''<p>Pretend Python has no <code>max</code>. Write a function that picks the bigger of <em>two</em>
numbers, and then a second function that finds the biggest of <em>three</em> by calling the first one (twice):</p>
<pre>def bigger(a, b):
    ...

def biggest(a, b, c):
    ...   # use bigger, not max and not a long if/elif</pre>
<p>Use <code>biggest</code> to answer every line of the input.</p>''',
        input='<p>The first line holds <code>t</code>. Each of the next <code>t</code> lines holds three integers.</p>',
        output='<p><code>t</code> lines: the biggest of the three numbers on each line.</p>',
        constraints='<p>1 ≤ t ≤ 100; every number is between −10<sup>9</sup> and 10<sup>9</sup>.</p>',
        examples=[('4\n1 2 3\n9 -4 9\n-5 -2 -8\n7 7 7\n', '3\n9\n-2\n7\n')],
        hint='<p>The biggest of <code>a</code>, <code>b</code>, <code>c</code> is the bigger of <code>c</code> and (the bigger of <code>a</code> and <code>b</code>).</p>',
        solution=r'''
def bigger(a, b):
    if a > b:
        return a
    return b

def biggest(a, b, c):
    return bigger(bigger(a, b), c)

t = int(input())
for _ in range(t):
    a, b, c = map(int, input().split())
    print(biggest(a, b, c))
''',
        alt=r'''
t = int(input())
for _ in range(t):
    print(max(map(int, input().split())))
''',
        tests=lambda r: [lines(1, '0 0 0'), lines(3, '1 2 3', '3 2 1', '2 3 1'), lines(2, '-1000000000 -1000000000 -999999999', '1000000000 -1000000000 0')] + [
            (lambda t: lines(t, *[ints(rl(r, 3, -10 ** 9, 10 ** 9)) for _ in range(t)]))(r.randint(1, 100)) for _ in range(3)] + [
            (lambda t: lines(t, *[ints(rl(r, 3, -3, 3)) for _ in range(t)]))(r.randint(1, 100)) for _ in range(3)],
    ),
    Problem(
        slug='return-not-print', title='Return, Don\'t Print', level=1,
        statement='''<p>Mia wrote a shopping-bill program. It shows the first price and then crashes:</p>
<pre>def line_cost(qty, price):
    print(qty * price)

n = int(input())
total = 0
for _ in range(n):
    qty, price = map(int, input().split())
    total += line_cost(qty, price)    # TypeError: unsupported operand type(s) for +=: 'int' and 'NoneType'
print('total', total)</pre>
<p>Fix it. <code>line_cost</code> should give its answer back instead of printing it. Your program must print the
cost of each line of the bill, and then the word <code>total</code> followed by the sum.</p>''',
        input='<p>The first line holds <code>n</code>. Each of the next <code>n</code> lines holds a quantity and a price per item.</p>',
        output='<p><code>n</code> lines with the cost of each line (quantity × price), then a line <code>total X</code>.</p>',
        constraints='<p>1 ≤ n ≤ 100; 1 ≤ quantity ≤ 100; 1 ≤ price ≤ 10000.</p>',
        examples=[('3\n2 15\n1 99\n10 3\n', '30\n99\n30\ntotal 159\n')],
        hint='<p>A function that ends without <code>return</code> gives back <code>None</code>. Who should do the printing now?</p>',
        solution=r'''
def line_cost(qty, price):
    return qty * price

n = int(input())
total = 0
for _ in range(n):
    qty, price = map(int, input().split())
    cost = line_cost(qty, price)
    print(cost)
    total += cost
print('total', total)
''',
        alt=r'''
import sys
d = list(map(int, sys.stdin.read().split()))
costs = [d[1 + 2 * i] * d[2 + 2 * i] for i in range(d[0])]
print('\n'.join(map(str, costs)))
print(f'total {sum(costs)}')
''',
        explanation='<p>The broken version printed the cost inside the function, so the screen looked right for the first line. '
                    'But the function gave back <code>None</code>, and <code>total += None</code> is an error. The fix is to '
                    '<code>return</code> the cost and let the main program print it and add it up.</p>',
        tests=lambda r: [lines(1, '1 1'), lines(1, '100 10000'), lines(2, '5 1', '1 5')] + [
            (lambda n: lines(n, *[f'{r.randint(1, 100)} {r.randint(1, 10000)}' for _ in range(n)]))(r.randint(1, 100)) for _ in range(6)],
    ),
    Problem(
        slug='square-unless-told', title='Square Unless Told Otherwise', level=1,
        statement='''<p>Write a power function whose exponent has a <strong>default value</strong> of 2:</p>
<pre>def power(base, exp=2):
    ...   # base multiplied by itself exp times (power(b, 0) is 1)</pre>
<p>Each input line holds either one number or two. With one number <code>b</code>, print <code>power(b)</code>;
with two numbers <code>b e</code>, print <code>power(b, e)</code>.</p>''',
        input='<p>The first line holds <code>n</code>. Each of the next <code>n</code> lines holds <code>b</code>, or <code>b</code> and <code>e</code>.</p>',
        output='<p><code>n</code> lines: the answers.</p>',
        constraints='<p>1 ≤ n ≤ 50; −100 ≤ b ≤ 100; 0 ≤ e ≤ 12.</p>',
        examples=[('4\n5\n2 10\n-3\n7 0\n', '25\n1024\n9\n1\n')],
        hint='<p>Split the line into a list and look at its length to decide which way to call <code>power</code>. Try it with a loop that multiplies, '
             'not with <code>**</code>.</p>',
        solution=r'''
def power(base, exp=2):
    result = 1
    for _ in range(exp):
        result *= base
    return result

n = int(input())
for _ in range(n):
    nums = list(map(int, input().split()))
    if len(nums) == 1:
        print(power(nums[0]))
    else:
        print(power(nums[0], nums[1]))
''',
        alt=r'''
n = int(input())
for _ in range(n):
    nums = list(map(int, input().split()))
    print(nums[0] ** (nums[1] if len(nums) > 1 else 2))
''',
        tests=lambda r: [lines(1, 0), lines(1, '0 0'), lines(3, '-100 12', '100 12', '-1 11'), lines(2, '-100', '1')] + [
            (lambda n: lines(n, *[str(r.randint(-100, 100)) if r.random() < 0.4 else f'{r.randint(-100, 100)} {r.randint(0, 12)}' for _ in range(n)]))(r.randint(1, 50))
            for _ in range(5)],
    ),
    Problem(
        slug='min-and-max-together', title='Smallest and Largest Together', level=1,
        statement='''<p>Write one function that walks through a list <em>once</em> and gives back both its smallest and its
largest number as a pair (a tuple):</p>
<pre>def min_max(nums):
    ...
    return lo, hi</pre>
<p>Try it without the built-in <code>min</code> and <code>max</code>. For each list in the input, print the smallest
number, the largest number and the gap between them.</p>''',
        input='<p>The first line holds <code>t</code>. Each of the next <code>t</code> lines starts with <code>k</code>, followed by the <code>k</code> numbers of one list.</p>',
        output='<p><code>t</code> lines, each with three numbers: smallest, largest, largest − smallest.</p>',
        constraints='<p>1 ≤ t ≤ 20; 1 ≤ k ≤ 30; every number is between −10<sup>6</sup> and 10<sup>6</sup>.</p>',
        examples=[('3\n4 3 9 -2 5\n1 7\n3 4 4 4\n', '-2 9 11\n7 7 0\n4 4 0\n',
                   'The first number on each line is <code>k</code>, not part of the list.')],
        hint='<p>Start <code>lo</code> and <code>hi</code> at the first number. Unpack the answer with <code>lo, hi = min_max(nums)</code>.</p>',
        solution=r'''
def min_max(nums):
    lo = hi = nums[0]
    for x in nums:
        if x < lo:
            lo = x
        if x > hi:
            hi = x
    return lo, hi

t = int(input())
for _ in range(t):
    row = list(map(int, input().split()))
    lo, hi = min_max(row[1:])
    print(lo, hi, hi - lo)
''',
        alt=r'''
t = int(input())
for _ in range(t):
    row = list(map(int, input().split()))[1:]
    row.sort()
    print(row[0], row[-1], row[-1] - row[0])
''',
        explanation='<p>Watch out for the first number of each line: it is the count <code>k</code>, so the list is <code>row[1:]</code>.</p>',
        tests=lambda r: [lines(1, '1 -1000000'), lines(1, '2 -1000000 1000000'), lines(2, '3 5 4 3', '3 3 4 5')] + [
            (lambda t: lines(t, *[(lambda k: f'{k} ' + ints(rl(r, k, -10 ** 6, 10 ** 6)))(r.randint(1, 30)) for _ in range(t)]))(r.randint(1, 20))
            for _ in range(6)],
    ),
    Problem(
        slug='fix-the-counter', title='Fix the Counter', level=1,
        statement='''<p>Leo wants to count how many words are <em>long</em> (more than <code>k</code> letters) and how many
are <em>short</em>. His program crashes with <code>UnboundLocalError</code>:</p>
<pre>count = 0

def check(word, k):
    if len(word) &gt; k:
        count += 1        # UnboundLocalError: cannot access local variable 'count'

k = int(input())
for w in input().split():
    check(w, k)
print(count, ...)</pre>
<p>Rewrite it without <code>global</code>: write a function <code>is_long(word, k)</code> that returns
<code>True</code> or <code>False</code>, and let the main program do the counting.</p>''',
        input='<p>The first line holds <code>k</code>. The second line holds one or more words separated by spaces.</p>',
        output='<p>Two numbers on one line: how many words are long, and how many are short (<code>k</code> letters or fewer).</p>',
        constraints='<p>1 ≤ k ≤ 20; at most 200 words, each 1 to 20 lowercase letters.</p>',
        examples=[('4\nthe quick brown fox jumps\n', '3 2\n', '<code>quick</code>, <code>brown</code> and <code>jumps</code> have 5 letters; '
                   '<code>the</code> and <code>fox</code> have 3. A 4-letter word would count as short.')],
        hint='<p>Because the function assigns to <code>count</code>, Python treats <code>count</code> as a local name inside it. '
             'Move the counting out of the function.</p>',
        solution=r'''
def is_long(word, k):
    return len(word) > k

k = int(input())
words = input().split()
long_ones = 0
for w in words:
    if is_long(w, k):
        long_ones += 1
print(long_ones, len(words) - long_ones)
''',
        alt=r'''
count = 0

def check(word, k):
    global count
    if len(word) > k:
        count += 1

k = int(input())
words = input().split()
for w in words:
    check(w, k)
print(count, len(words) - count)
''',
        explanation='<p>Inside <code>check</code>, the line <code>count += 1</code> assigns to <code>count</code>, so Python makes '
                    '<code>count</code> local to the whole function, and then it has no value when it is read. <code>global count</code> '
                    'would silence the error (the second solution does that), but a function that just answers a question and lets the '
                    'caller count is cleaner and can be reused anywhere.</p>',
        tests=lambda r: [lines(1, 'a'), lines(1, 'ab'), lines(20, 'abcdefghijklmnopqrst'), lines(3, 'abc abcd ab abcde')] + [
            lines(r.randint(1, 8), ' '.join(word(r, 1, 12) for _ in range(r.randint(1, 200)))) for _ in range(5)],
    ),
    Problem(
        slug='prime-checker', title='Prime Checker', level=1,
        statement='''<p>Write <code>is_prime(n)</code>, which returns <code>True</code> when <code>n</code> is prime and
<code>False</code> otherwise, and use it to answer many questions. Remember that 1 is <em>not</em> prime, and 2 is.</p>
<pre>def is_prime(n):
    ...</pre>''',
        input='<p>The first line holds <code>q</code>. Each of the next <code>q</code> lines holds one number <code>n</code>.</p>',
        output='<p><code>q</code> lines, each <code>prime</code> or <code>not prime</code>.</p>',
        constraints='<p>1 ≤ q ≤ 100; 1 ≤ n ≤ 10<sup>7</sup>.</p>',
        examples=[('5\n1\n2\n15\n97\n9999991\n', 'not prime\nprime\nnot prime\nprime\nprime\n')],
        hint='<p>Only try divisors <code>d</code> while <code>d * d &lt;= n</code>: if <code>n</code> had a divisor bigger than its square root, '
             'it would also have one smaller. Return as soon as you find one.</p>',
        solution=r'''
def is_prime(n):
    if n < 2:
        return False
    d = 2
    while d * d <= n:
        if n % d == 0:
            return False
        d += 1
    return True

q = int(input())
for _ in range(q):
    n = int(input())
    if is_prime(n):
        print('prime')
    else:
        print('not prime')
''',
        alt=r'''
def is_prime(n):
    if n < 4:
        return n >= 2
    if n % 2 == 0 or n % 3 == 0:
        return False
    i = 5
    while i * i <= n:
        if n % i == 0 or n % (i + 2) == 0:
            return False
        i += 6
    return True

q = int(input())
print('\n'.join('prime' if is_prime(int(input())) else 'not prime' for _ in range(q)))
''',
        tests=lambda r: [lines(3, 1, 2, 3), lines(4, 4, 9, 25, 49), lines(3, 9999991, 10000000, 9999973), lines(3, 3137 * 3163, 3121 * 3137, 3137 * 3137)] + [
            (lambda q: lines(q, *[r.randint(1, 10 ** r.randint(1, 7)) for _ in range(q)]))(r.randint(1, 100)) for _ in range(5)],
    ),
    Problem(
        slug='shrink-the-recipe', title='Shrinking a Recipe', level=1,
        statement='''<p>A recipe lists how many grams of each ingredient it needs. The cook wants the <em>smallest</em> recipe
with exactly the same proportions, using whole grams. That means dividing every amount by the greatest common divisor
(GCD) of all of them.</p>
<p>Write <code>gcd(a, b)</code> for two numbers, then find the GCD of the whole list by calling it again and again:
the GCD of <code>a, b, c</code> is <code>gcd(gcd(a, b), c)</code>.</p>''',
        input='<p>The first line holds <code>n</code>. The second line holds the <code>n</code> amounts.</p>',
        output='<p>Two lines: the GCD of all the amounts, then the shrunk amounts separated by single spaces.</p>',
        constraints='<p>1 ≤ n ≤ 100; 1 ≤ each amount ≤ 10<sup>9</sup>.</p>',
        examples=[('4\n300 450 150 600\n', '150\n2 3 1 4\n'), ('3\n7 5 3\n', '1\n7 5 3\n')],
        hint='<p>Euclid\'s idea: <code>gcd(a, b) = gcd(b, a % b)</code>, and <code>gcd(a, 0) = a</code>. Start with <code>g</code> as the first amount and fold in the rest.</p>',
        solution=r'''
def gcd(a, b):
    while b != 0:
        a, b = b, a % b
    return a

n = int(input())
amounts = list(map(int, input().split()))
g = amounts[0]
for x in amounts[1:]:
    g = gcd(g, x)
print(g)
print(*[x // g for x in amounts])
''',
        alt=r'''
import math
n = int(input())
a = list(map(int, input().split()))
g = 0
for x in a:
    g = math.gcd(g, x)
print(g)
print(' '.join(str(x // g) for x in a))
''',
        tests=lambda r: [nl([1]), nl([10 ** 9]), nl([6, 6, 6]), nl([10 ** 9, 999999999])] + [
            (lambda g: nl([g * x for x in rl(r, r.randint(1, 100), 1, 10 ** 9 // g)]))(r.choice([1, 2, 12, 1000, 999983, 10 ** 6])) for _ in range(5)],
    ),
    Problem(
        slug='digit-sums', title='Digit Sums', level=1,
        statement='''<p>Write <code>digit_sum(n)</code>, which returns the sum of the decimal digits of <code>n</code>, using
<code>% 10</code> and <code>// 10</code> (not strings). For example <code>digit_sum(2024)</code> is 8.</p>
<p>Print the digit sum of every number in the list, and then the number whose digit sum is the largest. If several
numbers tie for the largest digit sum, choose the one that comes first in the list.</p>''',
        input='<p>The first line holds <code>n</code>. The second line holds <code>n</code> whole numbers.</p>',
        output='<p>Two lines: the <code>n</code> digit sums separated by single spaces, then the winning number.</p>',
        constraints='<p>1 ≤ n ≤ 100; 0 ≤ each number ≤ 10<sup>12</sup>.</p>',
        examples=[('5\n2024 99 1000 81 900\n', '8 18 1 9 9\n99\n'), ('3\n12 30 21\n', '3 3 3\n12\n', 'All three tie, so the first one wins.')],
        hint='<p>The last digit of <code>n</code> is <code>n % 10</code>, and <code>n // 10</code> removes it. Be careful that the number 0 still works.</p>',
        solution=r'''
def digit_sum(n):
    total = 0
    while n > 0:
        total += n % 10
        n //= 10
    return total

n = int(input())
nums = list(map(int, input().split()))
sums = [digit_sum(x) for x in nums]
print(*sums)
best = 0
for i in range(1, n):
    if sums[i] > sums[best]:
        best = i
print(nums[best])
''',
        alt=r'''
n = int(input())
nums = input().split()
sums = [sum(int(c) for c in s) for s in nums]
print(' '.join(map(str, sums)))
print(nums[sums.index(max(sums))])
''',
        tests=lambda r: [nl([0]), nl([10 ** 12]), nl([999999999999, 0]), nl([5, 14, 23, 50])] + [
            nl(rl(r, r.randint(1, 100), 0, 10 ** r.randint(1, 12))) for _ in range(5)],
    ),
    Problem(
        slug='palindromes-in-list', title='Palindromes in the List', level=1,
        statement='''<p>A number is a palindrome when it reads the same backwards, like 121 or 7. Write two functions:
<code>reverse_number(n)</code>, which returns the number with its digits in reverse order, and
<code>is_palindrome(n)</code>, which uses it.</p>
<pre>def reverse_number(n):
    ...

def is_palindrome(n):
    return ...   # one line, using reverse_number</pre>
<p>Print all the palindromes in the list, in their original order.</p>''',
        input='<p>The first line holds <code>n</code>. The second line holds <code>n</code> whole numbers.</p>',
        output='<p>The palindromes in input order, separated by single spaces, or <code>none</code> if there are none.</p>',
        constraints='<p>1 ≤ n ≤ 100; 0 ≤ each number ≤ 10<sup>9</sup>.</p>',
        examples=[('6\n121 10 7 1331 123 0\n', '121 7 1331 0\n'), ('2\n10 12\n', 'none\n', '10 reversed is 01, which is just 1.')],
        hint='<p>Build the reversed number digit by digit: <code>rev = rev * 10 + n % 10</code>, then drop the last digit of <code>n</code>.</p>',
        solution=r'''
def reverse_number(n):
    rev = 0
    while n > 0:
        rev = rev * 10 + n % 10
        n //= 10
    return rev

def is_palindrome(n):
    return reverse_number(n) == n

n = int(input())
nums = list(map(int, input().split()))
found = [x for x in nums if is_palindrome(x)]
if found:
    print(*found)
else:
    print('none')
''',
        alt=r'''
n = int(input())
p = [s for s in input().split() if s == s[::-1]]
print(' '.join(p) if p else 'none')
''',
        tests=lambda r: [nl([0]), nl([10]), nl([1000000000, 999999999]), nl([11, 110, 1001, 1010])] + [
            nl([r.choice([r.randint(0, 10 ** r.randint(1, 9)), int((lambda s: s + s[::-1][r.randint(0, 1):])(str(r.randint(1, 9999))))])
                for _ in range(r.randint(1, 100))]) for _ in range(5)],
    ),
    Problem(
        slug='leap-years-between', title='Leap Years Between', level=1,
        statement='''<p>A year is a leap year if it can be divided by 4, except that years divisible by 100 are not leap years
unless they can also be divided by 400. So 2024 and 2000 are leap years, but 1900 and 2023 are not.</p>
<p>Write <code>is_leap(y)</code> and use it to count the leap years from year <code>a</code> to year <code>b</code>,
both included. Also print the first and the last of them.</p>''',
        input='<p>One line with <code>a</code> and <code>b</code>.</p>',
        output='<p>The number of leap years on the first line. If there is at least one, a second line with the first and the last leap year '
               '(the same year twice if there is only one).</p>',
        constraints='<p>1 ≤ a ≤ b ≤ 9999.</p>',
        examples=[('1896 1912\n', '4\n1896 1912\n', '1896, 1904, 1908 and 1912. The year 1900 is not a leap year.'),
                  ('2001 2003\n', '0\n')],
        hint='<p>Loop over every year from <code>a</code> to <code>b</code> and ask <code>is_leap</code>. Remember the first one you meet and the latest one.</p>',
        solution=r'''
def is_leap(y):
    return y % 4 == 0 and (y % 100 != 0 or y % 400 == 0)

a, b = map(int, input().split())
leaps = [y for y in range(a, b + 1) if is_leap(y)]
print(len(leaps))
if leaps:
    print(leaps[0], leaps[-1])
''',
        alt=r'''
def upto(y):
    return y // 4 - y // 100 + y // 400

a, b = map(int, input().split())
c = upto(b) - upto(a - 1)
print(c)
if c:
    first = a
    while not (first % 4 == 0 and (first % 100 != 0 or first % 400 == 0)):
        first += 1
    last = b
    while not (last % 4 == 0 and (last % 100 != 0 or last % 400 == 0)):
        last -= 1
    print(first, last)
''',
        tests=['1 3', '4 4', '1900 1900', '2000 2000', '1 9999', '1897 1903', '2096 2104', '1600 2400', '9995 9999', '2023 2025'],
    ),
    Problem(
        slug='year-at-a-glance', title='A Year at a Glance', level=1,
        statement='''<p>Write <code>is_leap(y)</code> and <code>days_in_month(y, m)</code>; the second should call the first
when <code>m</code> is February. (April, June, September and November have 30 days; February has 28, or 29 in a leap
year; every other month has 31.)</p>
<p>For each year in the input, print the lengths of its 12 months followed by the total number of days in the year.</p>''',
        input='<p>The first line holds <code>q</code>. Each of the next <code>q</code> lines holds a year <code>y</code>.</p>',
        output='<p><code>q</code> lines, each with 13 numbers separated by single spaces: the days in January … December, then the total.</p>',
        constraints='<p>1 ≤ q ≤ 50; 1 ≤ y ≤ 9999. The leap-year rule above applies to every year.</p>',
        examples=[('2\n2024\n1900\n', '31 29 31 30 31 30 31 31 30 31 30 31 366\n31 28 31 30 31 30 31 31 30 31 30 31 365\n')],
        hint='<p>Build the list of 12 month lengths with <code>days_in_month(y, m)</code> for <code>m</code> from 1 to 12, then add up the list.</p>',
        solution=r'''
def is_leap(y):
    return y % 4 == 0 and (y % 100 != 0 or y % 400 == 0)

def days_in_month(y, m):
    if m == 2:
        if is_leap(y):
            return 29
        return 28
    if m in (4, 6, 9, 11):
        return 30
    return 31

q = int(input())
for _ in range(q):
    y = int(input())
    months = [days_in_month(y, m) for m in range(1, 13)]
    print(*months, sum(months))
''',
        alt=r'''
import calendar
q = int(input())
for _ in range(q):
    y = int(input())
    ms = [calendar.monthrange(y, m)[1] for m in range(1, 13)]
    print(' '.join(map(str, ms + [sum(ms)])))
''',
        tests=lambda r: [lines(1, 1), lines(1, 2000), lines(1, 9999), lines(3, 2100, 2400, 2023)] + [
            (lambda q: lines(q, *rl(r, q, 1, 9999)))(r.randint(1, 50)) for _ in range(4)],
    ),
    Problem(
        slug='by-last-digit', title='Sorted by the Last Digit', level=1,
        statement='''<p>Sort a list of whole numbers by their last digit, smallest last digit first. Numbers with the same
last digit go in increasing order of their value.</p>
<p>Do it by writing your own key function and passing it to <code>sorted</code>:</p>
<pre>def sort_key(x):
    return ...   # a tuple: the most important rule first

print(*sorted(nums, key=sort_key))</pre>''',
        input='<p>The first line holds <code>n</code>. The second line holds <code>n</code> whole numbers.</p>',
        output='<p>The sorted numbers on one line, separated by single spaces.</p>',
        constraints='<p>1 ≤ n ≤ 200; 0 ≤ each number ≤ 10<sup>6</sup>.</p>',
        examples=[('7\n25 31 40 11 5 102 20\n', '20 40 11 31 102 5 25\n')],
        hint='<p>The last digit is <code>x % 10</code>. Tuples compare their first items first, and only look at the second items on a tie.</p>',
        solution=r'''
def sort_key(x):
    return (x % 10, x)

n = int(input())
nums = list(map(int, input().split()))
print(*sorted(nums, key=sort_key))
''',
        alt=r'''
n = int(input())
a = list(map(int, input().split()))
out = []
for d in range(10):
    out += sorted(x for x in a if x % 10 == d)
print(' '.join(map(str, out)))
''',
        tests=lambda r: [nl([0]), nl([9, 8, 7, 6, 5, 4, 3, 2, 1, 0]), nl([30, 20, 10]), nl([1000000, 999999, 5, 5])] + [
            nl(rl(r, r.randint(1, 200), 0, 10 ** r.randint(1, 6))) for _ in range(5)],
    ),
    Problem(
        slug='factorial-recursive', title='Factorial, Recursively', level=1,
        statement='''<p><code>n!</code> ("n factorial") is <code>1 × 2 × … × n</code>, and <code>0!</code> is 1. Since
<code>n! = n × (n − 1)!</code>, factorial can be written as a function that calls itself. Fill in the base case and
the recursive case:</p>
<pre>def factorial(n):
    if n == 0:
        return ...
    return ...</pre>
<p>Answer every question with it.</p>''',
        input='<p>The first line holds <code>q</code>. Each of the next <code>q</code> lines holds one <code>n</code>.</p>',
        output='<p><code>q</code> lines: <code>n!</code> for each question.</p>',
        constraints='<p>1 ≤ q ≤ 30; 0 ≤ n ≤ 30.</p>',
        examples=[('4\n0\n1\n5\n20\n', '1\n1\n120\n2432902008176640000\n')],
        hint='<p>The recursive case uses the answer to a smaller question: <code>factorial(n - 1)</code>.</p>',
        solution=r'''
def factorial(n):
    if n == 0:
        return 1
    return n * factorial(n - 1)

q = int(input())
for _ in range(q):
    print(factorial(int(input())))
''',
        alt=r'''
import math
q = int(input())
for _ in range(q):
    print(math.factorial(int(input())))
''',
        tests=lambda r: [lines(1, 0), lines(1, 30), lines(3, 1, 2, 3)] + [
            (lambda q: lines(q, *rl(r, q, 0, 30)))(r.randint(1, 30)) for _ in range(6)],
    ),
    Problem(
        slug='down-and-back-up', title='Down and Back Up', level=1,
        statement='''<p>Print a "bouncing" triangle of stars: rows of <code>n</code>, <code>n − 1</code>, …, 1 stars, and then
1, 2, …, <code>n</code> stars again. Write it as a <strong>recursive</strong> function <code>bounce(k)</code> that
prints a row of <code>k</code> stars, handles the smaller triangle, then prints its row again. No loops needed!</p>''',
        input='<p>One line with <code>n</code>.</p>',
        output='<p><code>2n</code> lines of stars, as described.</p>',
        constraints='<p>1 ≤ n ≤ 40.</p>',
        examples=[('3\n', '***\n**\n*\n*\n**\n***\n')],
        hint='<p>What should <code>bounce(0)</code> do? Then think about which lines are printed <em>before</em> the call to '
             '<code>bounce(k - 1)</code> and which <em>after</em> it.</p>',
        solution=r'''
def bounce(k):
    if k == 0:
        return
    print('*' * k)
    bounce(k - 1)
    print('*' * k)

bounce(int(input()))
''',
        alt=r'''
n = int(input())
for k in list(range(n, 0, -1)) + list(range(1, n + 1)):
    print('*' * k)
''',
        explanation='<p>The line printed before the recursive call appears on the way down; the same line printed after it appears '
                    'on the way back up, once all the smaller calls have finished.</p>',
        tests=[str(n) for n in (1, 2, 40, 5, 7, 10, 17, 25, 33)],
    ),

    # ── Level 2 ──────────────────────────────────────────────────────────
    Problem(
        slug='next-prime', title='The Next Prime', level=2,
        statement='''<p>For each number <code>n</code>, find the smallest prime number that is greater than or equal to
<code>n</code>. Write <code>is_prime(n)</code> first, then <code>next_prime(n)</code>, which keeps calling
<code>is_prime</code> until it says yes.</p>''',
        input='<p>The first line holds <code>q</code>. Each of the next <code>q</code> lines holds one <code>n</code>.</p>',
        output='<p><code>q</code> lines: the smallest prime ≥ <code>n</code> for each.</p>',
        constraints='<p>1 ≤ q ≤ 50; 1 ≤ n ≤ 10<sup>6</sup>.</p>',
        examples=[('5\n1\n10\n13\n24\n1000000\n', '2\n11\n13\n29\n1000003\n', '13 is prime itself, so it is its own answer.')],
        hint='<p><code>next_prime</code> is just a short <code>while</code> loop around <code>is_prime</code>: all the hard work is already done in the helper.</p>',
        solution=r'''
def is_prime(n):
    if n < 2:
        return False
    d = 2
    while d * d <= n:
        if n % d == 0:
            return False
        d += 1
    return True

def next_prime(n):
    while not is_prime(n):
        n += 1
    return n

q = int(input())
for _ in range(q):
    print(next_prime(int(input())))
''',
        alt=r'''
LIMIT = 1000100
sieve = [True] * (LIMIT + 1)
sieve[0] = sieve[1] = False
for i in range(2, int(LIMIT ** 0.5) + 1):
    if sieve[i]:
        sieve[i * i::i] = [False] * len(range(i * i, LIMIT + 1, i))
q = int(input())
for _ in range(q):
    n = int(input())
    while not sieve[n]:
        n += 1
    print(n)
''',
        tests=lambda r: [lines(2, 1, 2), lines(3, 3, 4, 8), lines(2, 492114, 999999), lines(3, 1327, 1328, 1361)] + [
            (lambda q: lines(q, *[r.randint(1, 10 ** r.randint(1, 6)) for _ in range(q)]))(r.randint(1, 50)) for _ in range(5)],
    ),
    Problem(
        slug='prime-inside-and-out', title='Prime Inside and Out', level=2,
        statement='''<p>Call a number <em>doubly prime</em> if it is prime <strong>and</strong> the sum of its digits is prime
too. For example 23 is doubly prime (2 + 3 = 5), but 19 is not (1 + 9 = 10).</p>
<p>Reuse two helpers, <code>is_prime(n)</code> and <code>digit_sum(n)</code>, to list every doubly prime number from
<code>a</code> to <code>b</code>.</p>''',
        input='<p>One line with <code>a</code> and <code>b</code>.</p>',
        output='<p>The count on the first line. If the count is not 0, a second line with the numbers in increasing order, separated by single spaces.</p>',
        constraints='<p>1 ≤ a ≤ b ≤ 50000; b − a ≤ 2000.</p>',
        examples=[('10 50\n', '6\n11 23 29 41 43 47\n', 'The primes 13, 17, 19, 31 and 37 drop out: their digit sums are 4, 8, 10, 4 and 10.'),
                  ('14 16\n', '0\n')],
        hint='<p>The test is one line: <code>is_prime(x) and is_prime(digit_sum(x))</code>. Notice the same <code>is_prime</code> is used for two different jobs.</p>',
        solution=r'''
def is_prime(n):
    if n < 2:
        return False
    d = 2
    while d * d <= n:
        if n % d == 0:
            return False
        d += 1
    return True

def digit_sum(n):
    total = 0
    while n > 0:
        total += n % 10
        n //= 10
    return total

a, b = map(int, input().split())
found = [x for x in range(a, b + 1) if is_prime(x) and is_prime(digit_sum(x))]
print(len(found))
if found:
    print(*found)
''',
        alt=r'''
a, b = map(int, input().split())
pr = lambda n: n > 1 and all(n % d for d in range(2, int(n ** 0.5) + 1))
f = [str(x) for x in range(a, b + 1) if pr(x) and pr(sum(map(int, str(x))))]
print(len(f))
if f:
    print(' '.join(f))
''',
        tests=lambda r: ['1 1', '2 2', '1 10', '14 16', '48000 50000', '24 28'] + [
            (lambda a: f'{a} {min(50000, a + r.randint(0, 2000))}')(r.randint(1, 50000)) for _ in range(4)],
    ),
    Problem(
        slug='buses-meet-again', title='When Do the Buses Meet Again?', level=2,
        statement='''<p>Several buses leave the station together at minute 0. Bus <code>i</code> comes back and leaves again every
<code>p<sub>i</sub></code> minutes. After how many minutes do <em>all</em> the buses leave together again?</p>
<p>That is the least common multiple (LCM) of all the periods. Write <code>gcd(a, b)</code>, then
<code>lcm(a, b)</code> using it, then fold <code>lcm</code> over the whole list.</p>''',
        input='<p>The first line holds <code>n</code>. The second line holds the <code>n</code> periods.</p>',
        output='<p>One integer: the first minute after 0 when all buses leave together.</p>',
        constraints='<p>1 ≤ n ≤ 30; 1 ≤ p<sub>i</sub> ≤ 100. The answer can be very large; Python\'s integers can hold it.</p>',
        examples=[('3\n4 6 10\n', '60\n'), ('2\n7 7\n', '7\n')],
        hint='<p><code>lcm(a, b) = a // gcd(a, b) * b</code>. Then the LCM of a list is <code>lcm(lcm(a, b), c)</code>, and so on.</p>',
        solution=r'''
def gcd(a, b):
    while b != 0:
        a, b = b, a % b
    return a

def lcm(a, b):
    return a // gcd(a, b) * b

n = int(input())
periods = list(map(int, input().split()))
answer = 1
for p in periods:
    answer = lcm(answer, p)
print(answer)
''',
        alt=r'''
n = int(input())
ps = list(map(int, input().split()))
ans = 1
for p in ps:
    m = ans
    while m % p:
        m += ans
    ans = m
print(ans)
''',
        tests=lambda r: [nl([1]), nl([100]), nl([1, 1, 1]), nl(list(range(71, 101))), nl([97, 89, 83, 79, 73, 71, 67, 61])] + [
            nl(rl(r, r.randint(1, 30), 1, 100)) for _ in range(4)],
    ),
    Problem(
        slug='fraction-calculator', title='Fraction Calculator', level=2,
        statement='''<p>Build a calculator for fractions out of small functions. Each line of input is a sum like
<code>1/2 + 1/3</code>. Work out the answer and print it in lowest terms.</p>
<p>A good plan: <code>parse("3/4")</code> gives the pair <code>(3, 4)</code>; <code>simplify(p, q)</code> divides by
the GCD and makes the bottom positive; <code>add</code>, <code>sub</code>, <code>mul</code> and <code>div</code> each
take two pairs and return a simplified pair; <code>show(p, q)</code> turns a pair back into text.</p>''',
        input='<p>The first line holds <code>n</code>. Each of the next <code>n</code> lines holds <code>a/b op c/d</code>, where <code>op</code> '
              'is one of <code>+ - * /</code> and there are spaces around it.</p>',
        output='<p><code>n</code> lines. Print each answer as <code>p/q</code> in lowest terms with <code>q &gt; 0</code>, and a minus sign '
               '(if any) on <code>p</code>. If the answer is a whole number, print just that number (so <code>4/2</code> is <code>2</code> and '
               '<code>0/5</code> is <code>0</code>).</p>',
        constraints='<p>1 ≤ n ≤ 50; −1000 ≤ a, c ≤ 1000; 1 ≤ b, d ≤ 1000; when <code>op</code> is <code>/</code>, <code>c ≠ 0</code>.</p>',
        examples=[('5\n1/2 + 1/3\n3/4 - 5/4\n2/3 * 9/4\n1/2 / -3/4\n7/7 - 1/1\n', '5/6\n-1/2\n3/2\n-2/3\n0\n')],
        hint='<p><code>a/b + c/d = (a·d + c·b) / (b·d)</code>, and dividing by <code>c/d</code> is multiplying by <code>d/c</code>. Let '
             '<code>simplify</code> deal with signs and common factors in one place, so the other functions never have to.</p>',
        solution=r'''
def gcd(a, b):
    while b != 0:
        a, b = b, a % b
    return a

def simplify(p, q):
    if q < 0:
        p, q = -p, -q
    g = gcd(abs(p), q)
    return p // g, q // g

def parse(text):
    top, bottom = text.split('/')
    return simplify(int(top), int(bottom))

def add(x, y):
    return simplify(x[0] * y[1] + y[0] * x[1], x[1] * y[1])

def sub(x, y):
    return add(x, (-y[0], y[1]))

def mul(x, y):
    return simplify(x[0] * y[0], x[1] * y[1])

def div(x, y):
    return mul(x, (y[1], y[0]))

def show(f):
    p, q = f
    if q == 1:
        return str(p)
    return f'{p}/{q}'

n = int(input())
for _ in range(n):
    left, op, right = input().split()
    x, y = parse(left), parse(right)
    if op == '+':
        print(show(add(x, y)))
    elif op == '-':
        print(show(sub(x, y)))
    elif op == '*':
        print(show(mul(x, y)))
    else:
        print(show(div(x, y)))
''',
        alt=r'''
from fractions import Fraction
n = int(input())
for _ in range(n):
    a, op, b = input().split()
    x, y = Fraction(a), Fraction(b)
    print({'+': x + y, '-': x - y, '*': x * y, '/': (x / y if y else 0)}[op])
''',
        explanation='<p>Dividing by a negative fraction makes the new bottom negative, as in the fourth example: '
                    '<code>1/2 ÷ (−3/4) = 4/−6</code>. Because <code>div</code> goes through <code>mul</code> and <code>mul</code> goes '
                    'through <code>simplify</code>, the sign is moved to the top in exactly one place in the program.</p>',
        tests=lambda r: [lines(1, '0/1 + 0/1'), lines(1, '-1000/1 * 1000/1'), lines(2, '1/1000 / -1000/1', '5/10 - 1/2'), lines(1, '1/3 + 2/3')] + [
            (lambda n: lines(n, *[(lambda op: f'{r.randint(-30, 30)}/{r.randint(1, 30)} {op} '
                                              f'{r.choice([1, -1]) * r.randint(1 if op == "/" else 0, 1000)}/{r.randint(1, 1000)}')(r.choice('+-*/'))
                                  for _ in range(n)]))(r.randint(1, 50)) for _ in range(5)],
    ),
    Problem(
        slug='day-of-the-year', title='Day of the Year', level=2,
        statement='''<p>1 January is day 1 of the year and 31 December is day 365 (or 366 in a leap year). For each date, print
which day of its year it is.</p>
<p>Build it from three helpers, each using the one before: <code>is_leap(y)</code>,
<code>days_in_month(y, m)</code> and <code>day_of_year(y, m, d)</code>.</p>''',
        input='<p>The first line holds <code>q</code>. Each of the next <code>q</code> lines holds a date as three numbers: year, month and day.</p>',
        output='<p><code>q</code> lines: the day number of each date.</p>',
        constraints='<p>1 ≤ q ≤ 50; every date is a real date with 1 ≤ year ≤ 9999. A year is a leap year if it divides by 4, '
                    'except years that divide by 100 but not by 400.</p>',
        examples=[('4\n2024 3 1\n2023 3 1\n2023 12 31\n2000 1 1\n', '61\n60\n365\n1\n')],
        hint='<p>The day number is <code>d</code> plus the lengths of all the <em>whole</em> months before month <code>m</code>.</p>',
        solution=r'''
def is_leap(y):
    return y % 4 == 0 and (y % 100 != 0 or y % 400 == 0)

def days_in_month(y, m):
    if m == 2:
        return 29 if is_leap(y) else 28
    if m in (4, 6, 9, 11):
        return 30
    return 31

def day_of_year(y, m, d):
    total = d
    for month in range(1, m):
        total += days_in_month(y, month)
    return total

q = int(input())
for _ in range(q):
    y, m, d = map(int, input().split())
    print(day_of_year(y, m, d))
''',
        alt=r'''
import datetime
q = int(input())
for _ in range(q):
    y, m, d = map(int, input().split())
    print(datetime.date(y, m, d).timetuple().tm_yday)
''',
        tests=lambda r: [lines(1, '1 1 1'), lines(2, '9999 12 31', '2000 12 31'), lines(3, '1900 3 1', '2000 3 1', '2100 2 28'), lines(2, '2024 2 29', '2024 12 31')] + [
            (lambda q: lines(q, *[ints(rdate(r, 1, 9999)) for _ in range(q)]))(r.randint(1, 50)) for _ in range(5)],
    ),
    Problem(
        slug='real-date-or-not', title='Real Date or Not?', level=2,
        statement='''<p>A web form lets people type a date as <code>DD/MM/YYYY</code>, and some people type nonsense like
<code>31/04/2023</code> (April has only 30 days) or <code>29/02/2023</code> (2023 is not a leap year). Check each
date.</p>
<p>Plan it as helpers: <code>is_leap</code>, <code>days_in_month</code>, and <code>is_valid(text)</code> which splits
the text, turns the parts into numbers and checks them.</p>''',
        input='<p>The first line holds <code>n</code>. Each of the next <code>n</code> lines holds a date written as exactly two digits, '
              'a slash, two digits, a slash and four digits.</p>',
        output='<p><code>n</code> lines, each <code>valid</code> or <code>invalid</code>.</p>',
        constraints='<p>1 ≤ n ≤ 100. The year is always between 0001 and 9999; the day and month can be anything from 00 to 99.</p>',
        examples=[('5\n29/02/2024\n29/02/2023\n31/04/2023\n00/05/2020\n15/13/2020\n', 'valid\ninvalid\ninvalid\ninvalid\ninvalid\n',
                   'Day 0 does not exist, and neither does month 13.')],
        hint='<p><code>int(\'09\')</code> is 9, so the leading zeros are no problem. Check the month first: you cannot ask '
             '<code>days_in_month</code> about month 13.</p>',
        solution=r'''
def is_leap(y):
    return y % 4 == 0 and (y % 100 != 0 or y % 400 == 0)

def days_in_month(y, m):
    if m == 2:
        return 29 if is_leap(y) else 28
    if m in (4, 6, 9, 11):
        return 30
    return 31

def is_valid(text):
    d, m, y = map(int, text.split('/'))
    if m < 1 or m > 12:
        return False
    return 1 <= d <= days_in_month(y, m)

n = int(input())
for _ in range(n):
    print('valid' if is_valid(input()) else 'invalid')
''',
        alt=r'''
import datetime
n = int(input())
for _ in range(n):
    d, m, y = map(int, input().split('/'))
    try:
        datetime.date(y, m, d)
        print('valid')
    except ValueError:
        print('invalid')
''',
        explanation='<p>Checking the month before calling <code>days_in_month</code> matters: for month 13 that function would '
                    'happily say 31, and <code>15/13/2020</code> would wrongly pass.</p>',
        tests=lambda r: [lines(1, '01/01/0001'), lines(3, '31/12/9999', '29/02/1900', '29/02/2000'), lines(4, '31/06/2020', '30/06/2020', '00/00/2020', '99/99/9999')] + [
            (lambda n: lines(n, *[(lambda y, m, d: f'{d:02d}/{m:02d}/{y:04d}')(r.choice([r.randint(1, 9999), r.choice([1900, 2000, 2023, 2024, 2100])]),
                                                                              r.choice([r.randint(1, 12)] * 4 + [r.randint(0, 99)]),
                                                                              r.choice([r.randint(1, 28), r.randint(28, 31), r.randint(28, 31), r.randint(0, 99)]))
                                  for _ in range(n)]))(r.randint(20, 100)) for _ in range(5)],
    ),
    Problem(
        slug='k-days-later', title='k Days Later', level=2,
        statement='''<p>What date is it <code>k</code> days after a given date? Write <code>next_day(y, m, d)</code>, which
returns the date of the following day as a tuple <code>(y, m, d)</code>, and simply call it <code>k</code> times.</p>
<pre>def next_day(y, m, d):
    ...
    return y, m, d</pre>''',
        input='<p>The first line holds <code>q</code>. Each of the next <code>q</code> lines holds a year, month, day and <code>k</code>.</p>',
        output='<p><code>q</code> lines: the new date as year, month and day separated by single spaces.</p>',
        constraints='<p>1 ≤ q ≤ 20; the date is real and its year is between 1900 and 2100; 0 ≤ k ≤ 3000. Use the usual leap-year rule.</p>',
        examples=[('3\n2023 12 31 1\n2024 2 28 2\n2023 1 1 365\n', '2024 1 1\n2024 3 1\n2024 1 1\n')],
        hint='<p>Inside <code>next_day</code>: add 1 to the day; if that goes past the end of the month, go to day 1 of the next month; if the month '
             'goes past 12, go to January of the next year. A <code>days_in_month</code> helper makes this short.</p>',
        solution=r'''
def is_leap(y):
    return y % 4 == 0 and (y % 100 != 0 or y % 400 == 0)

def days_in_month(y, m):
    if m == 2:
        return 29 if is_leap(y) else 28
    if m in (4, 6, 9, 11):
        return 30
    return 31

def next_day(y, m, d):
    d += 1
    if d > days_in_month(y, m):
        d = 1
        m += 1
        if m > 12:
            m = 1
            y += 1
    return y, m, d

q = int(input())
for _ in range(q):
    y, m, d, k = map(int, input().split())
    for _ in range(k):
        y, m, d = next_day(y, m, d)
    print(y, m, d)
''',
        alt=r'''
import datetime
q = int(input())
for _ in range(q):
    y, m, d, k = map(int, input().split())
    t = datetime.date(y, m, d) + datetime.timedelta(days=k)
    print(t.year, t.month, t.day)
''',
        tests=lambda r: [lines(1, '2000 1 1 0'), lines(2, '1900 2 28 1', '2000 2 28 1'), lines(2, '2100 12 31 3000', '1999 12 31 1'), lines(1, '2024 2 29 366')] + [
            (lambda q: lines(q, *[ints(rdate(r, 1900, 2100)) + f' {r.randint(0, 3000)}' for _ in range(q)]))(r.randint(1, 20)) for _ in range(5)],
    ),
    Problem(
        slug='next-palindrome', title='The Next Palindrome', level=2,
        statement='''<p>A car\'s odometer shows <code>n</code> kilometres. How far is it to the next reading that is a
palindrome (reads the same both ways)? Find the smallest palindrome strictly <em>greater</em> than <code>n</code> and
print it together with the distance.</p>
<p>Use an <code>is_palindrome(x)</code> helper and call it on <code>n + 1</code>, <code>n + 2</code>, … until it says yes.</p>''',
        input='<p>The first line holds <code>q</code>. Each of the next <code>q</code> lines holds one <code>n</code>.</p>',
        output='<p><code>q</code> lines, each with the next palindrome and how far away it is.</p>',
        constraints='<p>1 ≤ q ≤ 30; 0 ≤ n ≤ 10<sup>6</sup>.</p>',
        examples=[('4\n0\n9\n123\n999\n', '1 1\n11 2\n131 8\n1001 2\n', '9 is a palindrome, but we want one strictly greater than 9.')],
        hint='<p>A palindrome check with strings is one line: compare <code>str(x)</code> with its reverse.</p>',
        solution=r'''
def is_palindrome(x):
    s = str(x)
    return s == s[::-1]

def next_palindrome(n):
    x = n + 1
    while not is_palindrome(x):
        x += 1
    return x

q = int(input())
for _ in range(q):
    n = int(input())
    p = next_palindrome(n)
    print(p, p - n)
''',
        alt=r'''
def rev(x):
    r = 0
    while x:
        r = r * 10 + x % 10
        x //= 10
    return r

q = int(input())
for _ in range(q):
    n = int(input())
    x = n + 1
    while rev(x) != x:
        x += 1
    print(x, x - n)
''',
        tests=lambda r: [lines(1, 0), lines(1, 1000000), lines(3, 99999, 100000, 100001), lines(2, 10, 11)] + [
            (lambda q: lines(q, *[r.randint(0, 10 ** r.randint(1, 6)) for _ in range(q)]))(r.randint(1, 30)) for _ in range(5)],
    ),
    Problem(
        slug='reverse-and-add', title='Reverse and Add', level=2,
        statement='''<p>Take a number, add it to its own reverse, and repeat. Most numbers soon reach a palindrome: for 87,
87 + 78 = 165, 165 + 561 = 726, 726 + 627 = 1353, 1353 + 3531 = 4884, a palindrome after 4 steps.</p>
<p>Always do at least one step, even if the starting number is a palindrome. Stop as soon as the result is a
palindrome, or after 100 steps if that never happens.</p>
<p>Write <code>reverse_number(n)</code> and <code>is_palindrome(n)</code>, and use them in the main loop.</p>''',
        input='<p>The first line holds <code>q</code>. Each of the next <code>q</code> lines holds a starting number <code>n</code>.</p>',
        output='<p><code>q</code> lines: the number of steps and the palindrome reached, or <code>gave up</code> if 100 steps did not reach one.</p>',
        constraints='<p>1 ≤ q ≤ 30; 1 ≤ n ≤ 10000.</p>',
        examples=[('4\n87\n11\n89\n196\n', '4 4884\n1 22\n24 8813200023188\ngave up\n',
                   '11 is already a palindrome, but one step is always done. 196 is famous: nobody has ever turned it into a palindrome.')],
        hint='<p>A <code>for step in range(1, 101)</code> loop with a <code>break</code> fits well. Python integers never overflow, so big numbers are fine.</p>',
        solution=r'''
def reverse_number(n):
    rev = 0
    while n > 0:
        rev = rev * 10 + n % 10
        n //= 10
    return rev

def is_palindrome(n):
    return reverse_number(n) == n

q = int(input())
for _ in range(q):
    n = int(input())
    answer = 'gave up'
    for step in range(1, 101):
        n = n + reverse_number(n)
        if is_palindrome(n):
            answer = f'{step} {n}'
            break
    print(answer)
''',
        alt=r'''
q = int(input())
for _ in range(q):
    s = input().strip()
    out = 'gave up'
    for k in range(100):
        s = str(int(s) + int(s[::-1]))
        if s == s[::-1]:
            out = f'{k + 1} {s}'
            break
    print(out)
''',
        tests=lambda r: [lines(1, 1), lines(2, 196, 295), lines(3, 89, 98, 10000), lines(2, 9, 10)] + [
            (lambda q: lines(q, *rl(r, q, 1, 10000)))(r.randint(1, 30)) for _ in range(5)],
    ),
    Problem(
        slug='happy-numbers', title='Happy Numbers', level=2,
        statement='''<p>Start with a number and replace it by the sum of the squares of its digits, again and again. If you
eventually reach 1, the number is <em>happy</em>. For example 7 → 49 → 97 → 130 → 10 → 1, so 7 is happy. Unhappy numbers
get stuck in a loop that never reaches 1 (every one of them passes through 4).</p>
<p>Write <code>next_number(n)</code> and <code>is_happy(n)</code>, then list the happy numbers from <code>a</code> to
<code>b</code>.</p>''',
        input='<p>One line with <code>a</code> and <code>b</code>.</p>',
        output='<p>The count on the first line. If it is not 0, a second line with the happy numbers in increasing order, separated by single spaces.</p>',
        constraints='<p>1 ≤ a ≤ b ≤ 10<sup>5</sup>; b − a ≤ 1000.</p>',
        examples=[('1 20\n', '5\n1 7 10 13 19\n'), ('2 6\n', '0\n')],
        hint='<p>In <code>is_happy</code>, keep calling <code>next_number</code> until you reach 1 (happy) or 4 (stuck in the loop). '
             'Or remember every number you have seen in a set and stop when one repeats.</p>',
        solution=r'''
def next_number(n):
    total = 0
    while n > 0:
        d = n % 10
        total += d * d
        n //= 10
    return total

def is_happy(n):
    while n != 1 and n != 4:
        n = next_number(n)
    return n == 1

a, b = map(int, input().split())
happy = [x for x in range(a, b + 1) if is_happy(x)]
print(len(happy))
if happy:
    print(*happy)
''',
        alt=r'''
def happy(n):
    seen = set()
    while n != 1 and n not in seen:
        seen.add(n)
        n = sum(int(c) ** 2 for c in str(n))
    return n == 1

a, b = map(int, input().split())
h = [str(x) for x in range(a, b + 1) if happy(x)]
print(len(h))
if h:
    print(' '.join(h))
''',
        tests=lambda r: ['1 1', '4 4', '2 6', '99000 100000', '1 1000', '20 30'] + [
            (lambda a: f'{a} {min(100000, a + r.randint(0, 1000))}')(r.randint(1, 100000)) for _ in range(4)],
    ),
    Problem(
        slug='perfect-friends', title='Perfect Numbers and Friends', level=2,
        statement='''<p>The <em>proper divisors</em> of a number are its divisors smaller than itself: for 12 they are 1, 2,
3, 4 and 6. Let <code>s(n)</code> be their sum.</p>
<ul><li>If <code>s(n) = n</code>, then <code>n</code> is <strong>perfect</strong> (like 6 = 1 + 2 + 3).</li>
<li>Otherwise, if <code>m = s(n)</code> is at least 1 and <code>s(m) = n</code>, then <code>n</code> and <code>m</code> are
<strong>friends</strong> (amicable numbers): <code>s(220) = 284</code> and <code>s(284) = 220</code>.</li>
<li>Otherwise <code>n</code> is <strong>alone</strong>.</li></ul>
<p>Write <code>divisor_sum(n)</code> and use it (twice) for each number.</p>''',
        input='<p>The first line holds <code>q</code>. Each of the next <code>q</code> lines holds one <code>n</code>.</p>',
        output='<p><code>q</code> lines: <code>perfect</code>, <code>friends with m</code>, or <code>alone</code>.</p>',
        constraints='<p>1 ≤ q ≤ 30; 1 ≤ n ≤ 10<sup>6</sup>.</p>',
        examples=[('5\n6\n220\n284\n12\n1\n', 'perfect\nfriends with 284\nfriends with 220\nalone\nalone\n',
                   's(12) = 16 and s(16) = 15, which is not 12. The number 1 has no proper divisors, so s(1) = 0.')],
        hint='<p>Divisors come in pairs <code>d</code> and <code>n // d</code>, so you only need to try <code>d</code> up to the square root. '
             'Careful with a square number (do not count its root twice) and with 1.</p>',
        solution=r'''
def divisor_sum(n):
    if n == 1:
        return 0
    total = 1
    d = 2
    while d * d <= n:
        if n % d == 0:
            total += d
            if d != n // d:
                total += n // d
        d += 1
    return total

q = int(input())
for _ in range(q):
    n = int(input())
    m = divisor_sum(n)
    if m == n:
        print('perfect')
    elif m >= 1 and divisor_sum(m) == n:
        print('friends with', m)
    else:
        print('alone')
''',
        alt=r'''
def s(n):
    t = 0
    i = 1
    while i * i <= n:
        if n % i == 0:
            t += i + n // i
            if i * i == n:
                t -= i
        i += 1
    return t - n

q = int(input())
for _ in range(q):
    n = int(input())
    m = s(n)
    print('perfect' if m == n else (f'friends with {m}' if m and s(m) == n else 'alone'))
''',
        explanation='<p>The trap is <code>n = 1</code>: <code>s(1) = 0</code>, and asking for the divisors of 0 makes no sense. '
                    'The rule "<code>m</code> is at least 1" is there to skip it.</p>',
        tests=lambda r: [lines(1, 1), lines(4, 6, 28, 496, 8128), lines(4, 1184, 1210, 2620, 2924), lines(3, 4, 9, 1000000),
                         lines(6, 17296, 18416, 122368, 123152, 898216, 980984)] + [
            (lambda q: lines(q, *[r.choice([r.randint(1, 10 ** 6), r.randint(1, 30), r.choice(FRIENDLY)]) for _ in range(q)]))(r.randint(1, 30)) for _ in range(4)],
    ),
    Problem(
        slug='card-number-check', title='Checking Card Numbers', level=2,
        statement='''<p>Bank card numbers end in a <em>check digit</em> that catches most typing mistakes. To test a number with
the <strong>Luhn rule</strong>:</p>
<ol><li>Starting from the <em>rightmost</em> digit and moving left, double every second digit (the 2nd, 4th, 6th, … from the right).</li>
<li>If doubling gives a two-digit number, subtract 9 from it (so 7 → 14 → 5).</li>
<li>Add up all the digits, doubled or not. The number is valid when the total ends in 0.</li></ol>
<p>Check each (made-up) number. Split the job into helpers, for example <code>luhn_digit(d, position)</code> and
<code>is_valid(number_text)</code>.</p>''',
        input='<p>The first line holds <code>n</code>. Each of the next <code>n</code> lines holds a string of digits.</p>',
        output='<p><code>n</code> lines, each <code>valid</code> or <code>invalid</code>.</p>',
        constraints='<p>1 ≤ n ≤ 100; each string has 2 to 19 digits.</p>',
        examples=[('3\n79927398713\n79927398710\n18\n', 'valid\ninvalid\nvalid\n',
                   'For 18: the 8 stays 8, the 1 is doubled to 2, and 8 + 2 = 10 ends in 0.')],
        hint='<p>Reverse the string first; then the digits to double are exactly those at odd indexes 1, 3, 5, …</p>',
        solution=r'''
def luhn_digit(d, position):
    if position % 2 == 1:
        d *= 2
        if d > 9:
            d -= 9
    return d

def is_valid(number):
    total = 0
    for i, ch in enumerate(reversed(number)):
        total += luhn_digit(int(ch), i)
    return total % 10 == 0

n = int(input())
for _ in range(n):
    print('valid' if is_valid(input().strip()) else 'invalid')
''',
        alt=r'''
n = int(input())
for _ in range(n):
    s = input().strip()
    t = 0
    double = False
    for ch in s[::-1]:
        v = int(ch) * (2 if double else 1)
        t += v // 10 + v % 10
        double = not double
    print('invalid' if t % 10 else 'valid')
''',
        tests=lambda r: [lines(1, '00'), lines(2, '59', '91'), lines(2, '9999999999999999995', '1234567812345670'), lines(2, '4539148803436467', '4539148803436468')] + [
            lines(n, *[luhn_make(r) for _ in range(n)]) for n in (r.randint(1, 100) for _ in range(5))],
    ),
    Problem(
        slug='ticket-prices', title='Ticket Prices', level=2,
        statement='''<p>A theme park sets ticket prices like this:</p>
<ul><li>age 3 or under: free (0), always, whatever day it is;</li>
<li>age 4 to 12: 8; age 13 to 64: 15; age 65 and over: 9;</li>
<li>on a weekend, every ticket that is not free costs 3 more;</li>
<li>club members get 5 off every ticket that is not free (after the weekend extra).</li></ul>
<p>Write the price rule as one function whose two yes/no options have defaults, and call it with keyword arguments:</p>
<pre>def price(age, weekend=False, member=False):
    ...

price(30)                             # 15
price(30, weekend=True, member=True)  # 13</pre>''',
        input='<p>The first line holds <code>n</code>. Each of the next <code>n</code> lines starts with an age, followed by none, one or both '
              'of the words <code>weekend</code> and <code>member</code>, in any order.</p>',
        output='<p><code>n</code> lines with each ticket\'s price, then a line <code>total X</code>.</p>',
        constraints='<p>1 ≤ n ≤ 100; 0 ≤ age ≤ 110.</p>',
        examples=[('5\n30\n30 member weekend\n7 weekend\n2 weekend member\n70 member\n', '15\n13\n11\n0\n4\ntotal 43\n')],
        hint='<p>In the main program, <code>\'weekend\' in words</code> is already <code>True</code> or <code>False</code>, so you can pass it straight in: '
             '<code>price(age, weekend=\'weekend\' in words, …)</code>.</p>',
        solution=r'''
def price(age, weekend=False, member=False):
    if age <= 3:
        return 0
    if age <= 12:
        cost = 8
    elif age <= 64:
        cost = 15
    else:
        cost = 9
    if weekend:
        cost += 3
    if member:
        cost -= 5
    return cost

n = int(input())
total = 0
for _ in range(n):
    parts = input().split()
    age = int(parts[0])
    words = parts[1:]
    p = price(age, weekend='weekend' in words, member='member' in words)
    print(p)
    total += p
print('total', total)
''',
        alt=r'''
n = int(input())
out = []
for _ in range(n):
    line = input()
    a = int(line.split()[0])
    base = 0 if a < 4 else 8 if a < 13 else 15 if a < 65 else 9
    if base:
        base += 3 * ('weekend' in line) - 5 * ('member' in line)
    out.append(base)
print('\n'.join(map(str, out)))
print('total', sum(out))
''',
        tests=lambda r: [lines(1, 0), lines(4, '3 weekend member', '4 weekend member', '12', '13'), lines(3, '64 member', '65 member', '110 weekend')] + [
            (lambda n: lines(n, *[' '.join([str(r.choice([r.randint(0, 110), r.randint(0, 15), r.randint(60, 70)]))] +
                                           r.sample(['weekend', 'member'], r.randint(0, 2))) for _ in range(n)]))(r.randint(1, 100)) for _ in range(6)],
    ),
    Problem(
        slug='stats-in-one-call', title='Mean, Median and Mode in One Call', level=2,
        statement='''<p>Write one function that works out three averages of a list and returns them together as a tuple:</p>
<pre>def stats(nums):
    ...
    return mean, median, mode</pre>
<ul><li>the <strong>mean</strong> is the total divided by how many numbers there are;</li>
<li>the <strong>median</strong> is the middle number once the list is sorted; with an even count, it is the mean of the two middle numbers;</li>
<li>the <strong>mode</strong> is the number that appears most often; if several tie, the smallest of them.</li></ul>
<p>Your function must not change the caller\'s list: sort a copy, or use <code>sorted</code>.</p>''',
        input='<p>The first line holds <code>n</code>. The second line holds <code>n</code> integers.</p>',
        output='<p>One line: the mean and the median, each with exactly two digits after the decimal point (as <code>f\'{x:.2f}\'</code> prints them), then the mode.</p>',
        constraints='<p>1 ≤ n ≤ 100; 0 ≤ each number ≤ 100.</p>',
        examples=[('6\n3 1 4 1 5 9\n', '3.83 3.50 1\n'), ('4\n2 2 7 7\n', '4.50 4.50 2\n', '2 and 7 both appear twice, so the smaller one, 2, is the mode.')],
        hint='<p>Unpack the answer with <code>mean, median, mode = stats(nums)</code>. For the mode, <code>nums.count(x)</code> tells you how often <code>x</code> appears.</p>',
        solution=r'''
def stats(nums):
    n = len(nums)
    mean = sum(nums) / n
    s = sorted(nums)
    if n % 2 == 1:
        median = s[n // 2]
    else:
        median = (s[n // 2 - 1] + s[n // 2]) / 2
    mode = s[0]
    for x in s:
        if s.count(x) > s.count(mode):
            mode = x
    return mean, median, mode

n = int(input())
nums = list(map(int, input().split()))
mean, median, mode = stats(nums)
print(f'{mean:.2f} {median:.2f} {mode}')
''',
        alt=r'''
n = int(input())
a = list(map(int, input().split()))
b = sorted(a)
med = (b[(n - 1) // 2] + b[n // 2]) / 2
cnt = {}
for x in a:
    cnt[x] = cnt.get(x, 0) + 1
mode = min(cnt, key=lambda x: (-cnt[x], x))
print('%.2f %.2f %d' % (sum(a) / n, med, mode))
''',
        tests=lambda r: [nl([0]), nl([100, 0]), nl([5, 5, 5]), nl([1, 2, 3, 4, 5, 6, 7]), nl([9, 8, 9, 8, 1])] + [
            nl(rl(r, r.randint(1, 100), 0, r.choice([10, 100]))) for _ in range(5)],
    ),
    Problem(
        slug='sort-by-divisors', title='Sorted by Number of Divisors', level=2,
        statement='''<p>Sort numbers by how many divisors they have, fewest first. Numbers with the same number of divisors go
in increasing order. For example 1 has one divisor, 7 has two (1 and 7), and 12 has six (1, 2, 3, 4, 6, 12).</p>
<p>Write <code>count_divisors(n)</code>, then a key function built on it, and pass that to <code>sorted</code>.</p>''',
        input='<p>The first line holds <code>n</code>. The second line holds <code>n</code> positive integers.</p>',
        output='<p>The sorted numbers on one line, separated by single spaces.</p>',
        constraints='<p>1 ≤ n ≤ 100; 1 ≤ each number ≤ 10<sup>5</sup>.</p>',
        examples=[('7\n12 7 1 9 6 5 16\n', '1 5 7 9 6 16 12\n', 'Divisor counts: 1 has 1; 5 and 7 have 2; 9 has 3; 6 has 4; 16 has 5; 12 has 6.')],
        hint='<p>Count divisors in pairs up to the square root, like you did for primes. The key can be <code>lambda x: (count_divisors(x), x)</code>.</p>',
        solution=r'''
def count_divisors(n):
    count = 0
    d = 1
    while d * d <= n:
        if n % d == 0:
            count += 1
            if d != n // d:
                count += 1
        d += 1
    return count

def sort_key(x):
    return (count_divisors(x), x)

n = int(input())
nums = list(map(int, input().split()))
print(*sorted(nums, key=sort_key))
''',
        alt=r'''
n = int(input())
a = list(map(int, input().split()))
dc = {}
for x in set(a):
    dc[x] = sum(1 for d in range(1, x + 1) if x % d == 0) if x < 400 else sum(2 if d * d != x else 1 for d in range(1, int(x ** 0.5) + 1) if x % d == 0)
a.sort(key=lambda x: (dc[x], x))
print(' '.join(map(str, a)))
''',
        tests=lambda r: [nl([1]), nl([100000, 1]), nl([4, 9, 25, 2, 3]), nl([83160, 98280, 2, 99991])] + [
            nl(rl(r, r.randint(1, 100), 1, 10 ** r.randint(2, 5))) for _ in range(5)],
    ),
    Problem(
        slug='word-scores', title='Word Scores', level=2,
        statement='''<p>In a word game every letter is worth its place in the alphabet: <code>a</code> = 1, <code>b</code> = 2,
…, <code>z</code> = 26, and a word scores the sum of its letters. Rank the words from the highest score to the lowest;
words with equal scores go in alphabetical order.</p>
<p>Write <code>score(word)</code> and use it both in the sort key and when printing.</p>''',
        input='<p>The first line holds <code>n</code>. The second line holds <code>n</code> lowercase words.</p>',
        output='<p><code>n</code> lines, each with a word and its score, in ranked order.</p>',
        constraints='<p>1 ≤ n ≤ 100; each word has 1 to 15 letters. The same word may appear more than once; print it each time.</p>',
        examples=[('5\ncab abc zoo hi dog\n', 'zoo 56\ndog 26\nhi 17\nabc 6\ncab 6\n')],
        hint='<p><code>ord(c) - ord(\'a\') + 1</code> is the value of letter <code>c</code>. For "highest first, then A to Z", use a key like '
             '<code>(-score(w), w)</code>.</p>',
        solution=r'''
def score(word):
    total = 0
    for c in word:
        total += ord(c) - ord('a') + 1
    return total

n = int(input())
words = input().split()
for w in sorted(words, key=lambda w: (-score(w), w)):
    print(w, score(w))
''',
        alt=r'''
n = int(input())
ws = input().split()
vals = [(sum(ord(c) - 96 for c in w), w) for w in ws]
vals.sort(key=lambda p: p[1])
vals.sort(key=lambda p: p[0], reverse=True)
for s, w in vals:
    print(w, s)
''',
        tests=lambda r: [lines(1, 'a'), lines(2, 'z', 'zz'), lines(3, 'ba ab ab'), lines(4, 'zzzzzzzzzzzzzzz aaaaaaaaaaaaaaa c b')] + [
            (lambda n: lines(n, ' '.join(word(r, 1, 15, r.choice(['abc', 'abcdefghijklmnopqrstuvwxyz'])) for _ in range(n))))(r.randint(1, 100)) for _ in range(5)],
    ),
    Problem(
        slug='sort-clock-times', title='Sorting Clock Times', level=2,
        statement='''<p>Times are written on a 12-hour clock, like <code>7:05pm</code> or <code>12:30am</code>. Put them in order
through the day, from the earliest to the latest.</p>
<p>Careful: <code>12:xxam</code> is just after midnight (the very start of the day), and <code>12:xxpm</code> is just after
noon. Write <code>to_minutes(t)</code>, which turns a time into minutes after midnight, and use it as the sort key.</p>''',
        input='<p>The first line holds <code>n</code>. The second line holds <code>n</code> times. Each is the hour (1 to 12, no leading zero), '
              'a colon, two digits of minutes, and <code>am</code> or <code>pm</code>.</p>',
        output='<p>The times in order on one line, written exactly as in the input and separated by single spaces.</p>',
        constraints='<p>1 ≤ n ≤ 100. Times may repeat.</p>',
        examples=[('6\n1:15pm 12:00pm 11:59am 12:01am 9:30pm 6:45am\n', '12:01am 6:45am 11:59am 12:00pm 1:15pm 9:30pm\n')],
        hint='<p>Take the hour <code>% 12</code> so that 12 counts as 0, then add 12 hours for <code>pm</code>.</p>',
        solution=r'''
def to_minutes(t):
    hour, rest = t.split(':')
    minute = int(rest[:2])
    h = int(hour) % 12
    if rest[2:] == 'pm':
        h += 12
    return h * 60 + minute

n = int(input())
times = input().split()
print(*sorted(times, key=to_minutes))
''',
        alt=r'''
n = int(input())
ts = input().split()
def k(t):
    h, m = t[:-2].split(':')
    h = int(h)
    if t.endswith('am'):
        h = 0 if h == 12 else h
    else:
        h = 12 if h == 12 else h + 12
    return (h, int(m))
print(' '.join(sorted(ts, key=k)))
''',
        explanation='<p>Sorting the text directly goes wrong in two ways: <code>\'10:00am\' &lt; \'9:00am\'</code> as strings, and 12 o\'clock '
                    'belongs before 1 o\'clock. Turning each time into minutes after midnight fixes both at once.</p>',
        tests=lambda r: [lines(1, '12:00am'), lines(2, '11:59pm 12:00am'), lines(4, '12:00pm 12:00am 11:59am 11:59pm'), lines(3, '10:00am 9:00am 1:00am')] + [
            (lambda n: lines(n, ' '.join(f'{r.randint(1, 12)}:{r.randint(0, 59):02d}{r.choice(["am", "pm"])}' for _ in range(n))))(r.randint(1, 100))
            for _ in range(5)],
    ),
    Problem(
        slug='rule-you-pick', title='Sort by the Rule You Pick', level=2,
        statement='''<p>The first line of the input names a sorting rule; sort the words by it. Whatever the rule, words that tie
go in alphabetical order.</p>
<table>
<tr><th>rule</th><th>sort by</th></tr>
<tr><td><code>length</code></td><td>number of letters, shortest first</td></tr>
<tr><td><code>last</code></td><td>the last letter, a to z</td></tr>
<tr><td><code>vowels</code></td><td>number of vowels (a, e, i, o, u), fewest first</td></tr>
<tr><td><code>backwards</code></td><td>the word spelled backwards, in alphabetical order</td></tr>
</table>
<p>Write one small function per rule, put them in a dictionary keyed by the rule\'s name, and pick the function from
the dictionary instead of writing a long <code>if</code>/<code>elif</code> chain.</p>''',
        input='<p>The first line holds the rule. The second line holds <code>n</code>, and the third the <code>n</code> lowercase words.</p>',
        output='<p>The sorted words on one line, separated by single spaces.</p>',
        constraints='<p>1 ≤ n ≤ 100; each word has 1 to 12 letters.</p>',
        examples=[('vowels\n5\nbanana sky tree idea cat\n', 'sky cat tree banana idea\n'),
                  ('backwards\n4\nbanana sky tree idea\n', 'idea banana tree sky\n', 'Backwards they are ananab, yks, eert, aedi; in order: aedi, ananab, eert, yks.')],
        hint='<p><code>rules = {\'length\': len, \'last\': last_letter, …}</code>. Then <code>f = rules[name]</code>, and the key is '
             '<code>lambda w: (f(w), w)</code>.</p>',
        solution=r'''
def last_letter(w):
    return w[-1]

def vowels(w):
    return sum(1 for c in w if c in 'aeiou')

def backwards(w):
    return w[::-1]

rules = {'length': len, 'last': last_letter, 'vowels': vowels, 'backwards': backwards}

rule = input().strip()
n = int(input())
words = input().split()
f = rules[rule]
print(*sorted(words, key=lambda w: (f(w), w)))
''',
        alt=r'''
rule = input().strip()
n = int(input())
ws = sorted(input().split())
if rule == 'length':
    ws.sort(key=len)
elif rule == 'last':
    ws.sort(key=lambda w: w[-1])
elif rule == 'vowels':
    ws.sort(key=lambda w: len([c for c in w if c in 'aeiou']))
else:
    ws.sort(key=lambda w: w[::-1])
print(' '.join(ws))
''',
        tests=lambda r: [lines('length', 1, 'a'), lines('last', 3, 'ab bb ba'), lines('vowels', 3, 'xyz qrst bcd'), lines('backwards', 3, 'ab ba ab')] + [
            (lambda n, rule: lines(rule, n, ' '.join(word(r, 1, 12, 'aeioubcdklmnrst') for _ in range(n))))(r.randint(1, 100), rule)
            for rule in ['length', 'last', 'vowels', 'backwards', 'vowels', 'length']],
    ),
    Problem(
        slug='number-machine', title='The Number Machine', level=2,
        statement='''<p>A number machine has buttons. Each button is a tiny function:</p>
<table>
<tr><th>button</th><th>does</th></tr>
<tr><td><code>double</code></td><td><code>x · 2</code></td></tr>
<tr><td><code>inc</code> / <code>dec</code></td><td><code>x + 1</code> / <code>x − 1</code></td></tr>
<tr><td><code>square</code></td><td><code>x · x</code></td></tr>
<tr><td><code>half</code></td><td><code>x // 2</code> (rounded down, so −7 becomes −4)</td></tr>
<tr><td><code>neg</code></td><td><code>−x</code></td></tr>
<tr><td><code>rev</code></td><td>the digits reversed, keeping the sign: 120 → 21, −305 → −503</td></tr>
</table>
<p>Start from <code>x</code>, press the buttons in order and print the value after every press. Store the button
functions in a dictionary so the main loop is just a lookup and a call.</p>''',
        input='<p>The first line holds the starting number <code>x</code>. The second line holds the button names separated by spaces.</p>',
        output='<p>One line per button: the value after pressing it.</p>',
        constraints='<p>|x| ≤ 10<sup>9</sup>; 1 to 20 buttons; <code>square</code> is pressed at most 3 times.</p>',
        examples=[('-7\nhalf neg square rev inc double\n', '-4\n4\n16\n61\n62\n124\n')],
        hint='<p><code>rev</code> is the only button that needs more than one line: reverse the digits of <code>abs(x)</code>, then put the sign back.</p>',
        solution=r'''
def double(x):
    return x * 2

def half(x):
    return x // 2

def rev(x):
    r = int(str(abs(x))[::-1])
    if x < 0:
        return -r
    return r

buttons = {
    'double': double,
    'inc': lambda x: x + 1,
    'dec': lambda x: x - 1,
    'square': lambda x: x * x,
    'half': half,
    'neg': lambda x: -x,
    'rev': rev,
}

x = int(input())
for name in input().split():
    x = buttons[name](x)
    print(x)
''',
        alt=r'''
x = int(input())
for b in input().split():
    if b == 'double':
        x *= 2
    elif b == 'inc':
        x += 1
    elif b == 'dec':
        x -= 1
    elif b == 'square':
        x = x * x
    elif b == 'half':
        x //= 2
    elif b == 'neg':
        x = -x
    else:
        s = 1 if x >= 0 else -1
        y, r = abs(x), 0
        while y:
            r = r * 10 + y % 10
            y //= 10
        x = s * r
    print(x)
''',
        tests=lambda r: [lines(0, 'rev'), lines(-1, 'half half'), lines(10 ** 9, 'square square square'), lines(-120, 'rev neg rev dec half')] + [
            (lambda ops: lines(r.randint(-10 ** 9, 10 ** 9), ' '.join(ops)))(
                (lambda k: r.sample(['square'] * r.randint(0, 3) + [r.choice(['double', 'inc', 'dec', 'half', 'neg', 'rev', 'rev']) for _ in range(20)], k))(r.randint(1, 20)))
            for _ in range(5)],
    ),
    Problem(
        slug='changed-or-not', title='Changed or Not?', level=2,
        statement='''<p>Here are eight functions that each get a list:</p>
<pre>def add(nums, x):
    nums.append(x)

def wipe(nums):
    nums = []

def clear(nums):
    nums.clear()

def double(nums):
    nums = nums + nums

def grow(nums):
    nums += nums

def bump(nums):
    for i in range(len(nums)):
        nums[i] += 1

def bump_copy(nums):
    nums = [x + 1 for x in nums]

def shrink(nums):
    if nums:
        nums.pop()</pre>
<p>The main program starts with an empty list and runs a series of commands, calling the function with that name on
the list each time (<code>add 5</code> calls <code>add(nums, 5)</code>). After every command, print what the main
program\'s list holds. Before you write any code, try to predict which functions really change it!</p>''',
        input='<p>The first line holds <code>q</code>. Each of the next <code>q</code> lines holds one command: <code>add x</code>, <code>wipe</code>, '
              '<code>clear</code>, <code>double</code>, <code>grow</code>, <code>bump</code>, <code>bump_copy</code> or <code>shrink</code>.</p>',
        output='<p><code>q</code> lines: the list after each command, numbers separated by single spaces, or <code>empty</code> if it is empty.</p>',
        constraints='<p>1 ≤ q ≤ 40; −9 ≤ x ≤ 9; the list never holds more than 40 numbers.</p>',
        examples=[('7\nadd 1\nadd 2\nwipe\ndouble\ngrow\nbump_copy\nbump\n', '1\n1 2\n1 2\n1 2\n1 2 1 2\n1 2 1 2\n2 3 2 3\n',
                   '<code>wipe</code>, <code>double</code> and <code>bump_copy</code> only point their local name at a new list, so nothing happens '
                   'to the main list. <code>grow</code> uses <code>+=</code>, which changes the list itself.')],
        hint='<p>Ask of each function: does it change the list object (a method like <code>append</code>, <code>clear</code>, <code>pop</code>, '
             '<code>+=</code>, or <code>nums[i] = …</code>), or does it only do <code>nums = …</code>?</p>',
        solution=r'''
def add(nums, x):
    nums.append(x)

def wipe(nums):
    nums = []

def clear(nums):
    nums.clear()

def double(nums):
    nums = nums + nums

def grow(nums):
    nums += nums

def bump(nums):
    for i in range(len(nums)):
        nums[i] += 1

def bump_copy(nums):
    nums = [x + 1 for x in nums]

def shrink(nums):
    if nums:
        nums.pop()

commands = {'wipe': wipe, 'clear': clear, 'double': double, 'grow': grow,
            'bump': bump, 'bump_copy': bump_copy, 'shrink': shrink}

nums = []
q = int(input())
for _ in range(q):
    parts = input().split()
    if parts[0] == 'add':
        add(nums, int(parts[1]))
    else:
        commands[parts[0]](nums)
    if nums:
        print(*nums)
    else:
        print('empty')
''',
        alt=r'''
a = []
q = int(input())
for _ in range(q):
    c = input().split()
    if c[0] == 'add':
        a.append(int(c[1]))
    elif c[0] == 'clear':
        a = []
    elif c[0] == 'grow':
        a = a * 2
    elif c[0] == 'bump':
        a = [x + 1 for x in a]
    elif c[0] == 'shrink':
        a = a[:-1]
    print(' '.join(map(str, a)) if a else 'empty')
''',
        explanation='<p>Five of the functions reach the caller\'s list: <code>add</code>, <code>clear</code>, <code>grow</code>, '
                    '<code>bump</code> and <code>shrink</code> change the list object itself. '
                    '<code>wipe</code>, <code>double</code> and <code>bump_copy</code> assign a new list to the local name <code>nums</code>, '
                    'which the caller never sees. The surprise is <code>grow</code>: for lists, <code>nums += nums</code> extends the list '
                    'in place, while <code>nums = nums + nums</code> builds a new one.</p>',
        tests=lambda r: [lines(1, 'wipe'), lines(2, 'add -9', 'grow'), lines(3, 'shrink', 'add 3', 'shrink'), lines(4, 'add 0', 'bump', 'bump_copy', 'clear')] + [
            changes_case(r, r.randint(10, 40)) for _ in range(6)],
    ),
    Problem(
        slug='bank-account', title='A Bank Account Without Globals', level=2,
        statement='''<p>Simulate a bank account that starts at 0, using functions that take the balance <em>in</em> and give
the new balance back <em>out</em>, with no <code>global</code> anywhere:</p>
<pre>def deposit(balance, amount):        # returns the new balance
def withdraw(balance, amount):       # returns (new balance, True) or (balance, False)
def add_interest(balance, percent):  # adds percent % of the balance, rounded down</pre>
<p>A withdrawal bigger than the balance is refused and changes nothing.</p>''',
        input='<p>The first line holds <code>q</code>. Each of the next <code>q</code> lines holds a command: <code>deposit x</code>, '
              '<code>withdraw x</code>, <code>interest p</code> or <code>show</code>.</p>',
        output='<p>For every <code>show</code>, print the balance. For every refused withdrawal, print <code>refused</code>. Other commands print nothing.</p>',
        constraints='<p>1 ≤ q ≤ 100; 1 ≤ x ≤ 10<sup>6</sup>; 1 ≤ p ≤ 20.</p>',
        examples=[('7\ndeposit 100\nwithdraw 30\nshow\ninterest 10\nshow\nwithdraw 500\nshow\n', '70\n77\nrefused\n77\n',
                   '10% of 70 is 7.')],
        hint='<p>The main loop keeps the balance in one variable and always writes <code>balance = …(balance, …)</code>. '
             'For a withdrawal: <code>balance, ok = withdraw(balance, x)</code>.</p>',
        solution=r'''
def deposit(balance, amount):
    return balance + amount

def withdraw(balance, amount):
    if amount > balance:
        return balance, False
    return balance - amount, True

def add_interest(balance, percent):
    return balance + balance * percent // 100

balance = 0
q = int(input())
for _ in range(q):
    parts = input().split()
    cmd = parts[0]
    if cmd == 'deposit':
        balance = deposit(balance, int(parts[1]))
    elif cmd == 'withdraw':
        balance, ok = withdraw(balance, int(parts[1]))
        if not ok:
            print('refused')
    elif cmd == 'interest':
        balance = add_interest(balance, int(parts[1]))
    else:
        print(balance)
''',
        alt=r'''
import sys
lines_ = sys.stdin.read().split('\n')
b = 0
out = []
for ln in lines_[1:1 + int(lines_[0])]:
    p = ln.split()
    if p[0] == 'show':
        out.append(str(b))
        continue
    v = int(p[1])
    if p[0] == 'deposit':
        b += v
    elif p[0] == 'withdraw':
        if v <= b:
            b -= v
        else:
            out.append('refused')
    else:
        b = (b * (100 + v)) // 100
print('\n'.join(out))
''',
        tests=lambda r: [lines(1, 'show'), lines(2, 'withdraw 1', 'show'), lines(4, 'deposit 5', 'withdraw 5', 'show', 'withdraw 1'), lines(3, 'deposit 99', 'interest 1', 'show')] + [
            (lambda q: lines(q, *[r.choice([f'deposit {r.randint(1, 10 ** r.randint(1, 6))}', f'withdraw {r.randint(1, 10 ** r.randint(1, 6))}',
                                            f'interest {r.randint(1, 20)}', 'show', 'show']) for _ in range(q)]))(r.randint(5, 100)) for _ in range(5)],
    ),
    Problem(
        slug='climbing-stairs', title='Climbing the Stairs', level=2,
        statement='''<p>You climb a staircase of <code>n</code> steps, taking either 1 or 2 steps at a time. In how many different
ways can you reach the top? For 3 steps there are 3 ways: 1+1+1, 1+2 and 2+1.</p>
<p>Think recursively: your <em>first</em> move is either 1 step (then <code>n − 1</code> steps are left) or 2 steps (then
<code>n − 2</code> are left). Write <code>ways(n)</code> that calls itself.</p>''',
        input='<p>One line with <code>n</code>.</p>',
        output='<p>One integer: the number of ways.</p>',
        constraints='<p>1 ≤ n ≤ 20.</p>',
        examples=[('3\n', '3\n'), ('4\n', '5\n', '1+1+1+1, 1+1+2, 1+2+1, 2+1+1, 2+2.')],
        hint='<p>You need base cases. How many ways are there to climb 0 steps (you are already there)? And 1 step? A move of 2 when only 1 step '
             'is left is not allowed.</p>',
        solution=r'''
def ways(n):
    if n <= 1:
        return 1
    return ways(n - 1) + ways(n - 2)

print(ways(int(input())))
''',
        alt=r'''
n = int(input())
a, b = 1, 1
for _ in range(n - 1):
    a, b = b, a + b
print(b)
''',
        explanation='<p>Every way to the top starts with a 1-step or a 2-step, so <code>ways(n) = ways(n − 1) + ways(n − 2)</code>: the '
                    'Fibonacci numbers again. This plain recursion repeats a lot of work (it calls <code>ways(2)</code> thousands of '
                    'times for <code>n = 20</code>), which is fine here; later you will learn to remember answers instead.</p>',
        tests=[str(n) for n in (1, 2, 20, 5, 10, 13, 17, 19, 7)],
    ),

    # ── Level 3 ──────────────────────────────────────────────────────────
    Problem(
        slug='days-between-dates', title='Days Between Two Dates', level=3,
        statement='''<p>How many days apart are two dates? For example, from 1 January 2024 to 1 March 2024 is 60 days.</p>
<p>The trick that makes this easy is one well-chosen helper: <code>day_number(y, m, d)</code>, which counts the days from
a fixed starting point (say 1 January of year 1) up to the given date. Then the answer is just the difference of two day
numbers. Build <code>day_number</code> out of the helpers you already know.</p>''',
        input='<p>The first line holds <code>q</code>. Each of the next <code>q</code> lines holds two dates, each as year, month and day (six numbers).</p>',
        output='<p><code>q</code> lines: the number of days between the two dates (never negative; the second date may come first).</p>',
        constraints='<p>1 ≤ q ≤ 10; every date is real, with 1 ≤ year ≤ 9999. Use today\'s leap-year rule for every year, even long ago.</p>',
        examples=[('3\n2024 1 1 2024 3 1\n2000 1 1 1999 12 31\n1 1 1 9999 12 31\n', '60\n1\n3652058\n')],
        hint='<p><code>day_number</code> = (days in all the whole years before <code>y</code>) + (day of the year). The first part can be a loop '
             'over the years, or a formula: there are <code>(y−1)//4 − (y−1)//100 + (y−1)//400</code> leap years before year <code>y</code>.</p>',
        solution=r'''
def is_leap(y):
    return y % 4 == 0 and (y % 100 != 0 or y % 400 == 0)

def days_in_month(y, m):
    if m == 2:
        return 29 if is_leap(y) else 28
    if m in (4, 6, 9, 11):
        return 30
    return 31

def day_of_year(y, m, d):
    total = d
    for month in range(1, m):
        total += days_in_month(y, month)
    return total

def day_number(y, m, d):
    before = y - 1
    leaps = before // 4 - before // 100 + before // 400
    return before * 365 + leaps + day_of_year(y, m, d)

q = int(input())
for _ in range(q):
    y1, m1, d1, y2, m2, d2 = map(int, input().split())
    print(abs(day_number(y1, m1, d1) - day_number(y2, m2, d2)))
''',
        alt=r'''
import datetime
q = int(input())
for _ in range(q):
    a = list(map(int, input().split()))
    print(abs((datetime.date(*a[:3]) - datetime.date(*a[3:])).days))
''',
        tests=lambda r: [lines(1, '2024 5 5 2024 5 5'), lines(1, '1900 2 28 1900 3 1'), lines(2, '2000 2 28 2000 3 1', '9999 12 31 1 1 1'),
                         lines(1, '2023 12 31 2024 1 1')] + [
            (lambda q: lines(q, *[ints(rdate(r, 1, 9999) + rdate(r, 1, 9999)) for _ in range(q)]))(r.randint(1, 10)) for _ in range(3)] + [
            (lambda q: lines(q, *[ints(rdate(r, 1990, 2030) + rdate(r, 1990, 2030)) for _ in range(q)]))(r.randint(1, 10)) for _ in range(2)],
    ),
    Problem(
        slug='friday-the-13th', title='Friday the 13th', level=3,
        statement='''<p>Some people think Friday the 13th is unlucky. List every Friday the 13th from the start of year
<code>a</code> to the end of year <code>b</code>.</p>
<p>All you need to know is that <strong>1 January 1900 was a Monday</strong>. Plan your helpers: count how many days a
date is after 1 January 1900, and the weekday follows from that count (7 days later is the same weekday again).</p>''',
        input='<p>One line with <code>a</code> and <code>b</code>.</p>',
        output='<p>The number of Friday the 13ths on the first line, then one line for each of them in date order: its year and month.</p>',
        constraints='<p>1900 ≤ a ≤ b ≤ 2100.</p>',
        examples=[('2026 2026\n', '3\n2026 2\n2026 3\n2026 11\n')],
        hint='<p>If <code>days_since(y, m, d)</code> is 0 for 1 January 1900 (a Monday), then the weekday is <code>days_since(y, m, d) % 7</code>, '
             'with 0 = Monday, 1 = Tuesday, … So which remainder is Friday?</p>',
        solution=r'''
def is_leap(y):
    return y % 4 == 0 and (y % 100 != 0 or y % 400 == 0)

def days_in_month(y, m):
    if m == 2:
        return 29 if is_leap(y) else 28
    if m in (4, 6, 9, 11):
        return 30
    return 31

def days_since(y, m, d):
    total = 0
    for year in range(1900, y):
        total += 366 if is_leap(year) else 365
    for month in range(1, m):
        total += days_in_month(y, month)
    return total + d - 1

def is_friday(y, m, d):
    return days_since(y, m, d) % 7 == 4

a, b = map(int, input().split())
found = []
for y in range(a, b + 1):
    for m in range(1, 13):
        if is_friday(y, m, 13):
            found.append((y, m))
print(len(found))
for y, m in found:
    print(y, m)
''',
        alt=r'''
import datetime
a, b = map(int, input().split())
f = [(y, m) for y in range(a, b + 1) for m in range(1, 13) if datetime.date(y, m, 13).weekday() == 4]
print(len(f))
for y, m in f:
    print(y, m)
''',
        explanation='<p>You do not need to know which weekday any other date fell on: counting days from one known date is enough. '
                    'Every year has at least one Friday the 13th and never more than three.</p>',
        tests=['1900 1900', '2100 2100', '1900 2100', '2015 2015', '1998 1999', '2000 2000', '1950 1960', '2040 2099', '1984 1984'],
    ),
    Problem(
        slug='roman-calculator', title='Roman Numeral Calculator', level=3,
        statement='''<p>Add and subtract numbers written in Roman numerals, and give the answer in Roman numerals too.</p>
<p>The symbols are I = 1, V = 5, X = 10, L = 50, C = 100, D = 500, M = 1000. Symbols are written largest first and added
up, except for six pairs where a smaller symbol in front means "subtract": IV = 4, IX = 9, XL = 40, XC = 90, CD = 400,
CM = 900. So 1994 is MCMXCIV.</p>
<p>Write two helpers that undo each other, <code>to_int(roman)</code> and <code>to_roman(n)</code>, and let the main
program just convert, calculate and convert back.</p>''',
        input='<p>The first line holds <code>n</code>. Each of the next <code>n</code> lines holds <code>A op B</code>, where <code>A</code> and '
              '<code>B</code> are Roman numerals and <code>op</code> is <code>+</code> or <code>-</code>.</p>',
        output='<p><code>n</code> lines: each answer as a Roman numeral, written in the standard way (the shortest form, using the six pairs above).</p>',
        constraints='<p>1 ≤ n ≤ 50; every numeral in the input is written in the standard way; every answer is between 1 and 3999.</p>',
        examples=[('3\nXIV + XXVIII\nMMXXVI - MCMXCIV\nIX + I\n', 'XLII\nXXXII\nX\n')],
        hint='<p><code>to_int</code>: walk through the symbols; if a symbol is smaller than the one after it, subtract it, otherwise add it. '
             '<code>to_roman</code>: keep a list of values from 1000 down to 1 (including 900, 400, 90, 40, 9, 4) and greedily take the biggest that fits.</p>',
        solution=r'''
VALUE = {'I': 1, 'V': 5, 'X': 10, 'L': 50, 'C': 100, 'D': 500, 'M': 1000}
TABLE = [(1000, 'M'), (900, 'CM'), (500, 'D'), (400, 'CD'), (100, 'C'), (90, 'XC'),
         (50, 'L'), (40, 'XL'), (10, 'X'), (9, 'IX'), (5, 'V'), (4, 'IV'), (1, 'I')]

def to_int(roman):
    total = 0
    for i in range(len(roman)):
        v = VALUE[roman[i]]
        if i + 1 < len(roman) and v < VALUE[roman[i + 1]]:
            total -= v
        else:
            total += v
    return total

def to_roman(n):
    out = ''
    for value, symbols in TABLE:
        while n >= value:
            out += symbols
            n -= value
    return out

n = int(input())
for _ in range(n):
    a, op, b = input().split()
    if op == '+':
        result = to_int(a) + to_int(b)
    else:
        result = to_int(a) - to_int(b)
    print(to_roman(result))
''',
        alt=r'''
def val(s):
    for pair, v in (('CM', 900), ('CD', 400), ('XC', 90), ('XL', 40), ('IX', 9), ('IV', 4)):
        s = s.replace(pair, '+' + str(v) + '+')
    for ch, v in (('M', 1000), ('D', 500), ('C', 100), ('L', 50), ('X', 10), ('V', 5), ('I', 1)):
        s = s.replace(ch, '+' + str(v) + '+')
    return sum(int(t) for t in s.split('+') if t)

def rom(n):
    th = ['', 'M', 'MM', 'MMM']
    hu = ['', 'C', 'CC', 'CCC', 'CD', 'D', 'DC', 'DCC', 'DCCC', 'CM']
    te = ['', 'X', 'XX', 'XXX', 'XL', 'L', 'LX', 'LXX', 'LXXX', 'XC']
    on = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX']
    return th[n // 1000] + hu[n // 100 % 10] + te[n // 10 % 10] + on[n % 10]

n = int(input())
for _ in range(n):
    a, op, b = input().split()
    print(rom(val(a) + val(b) if op == '+' else val(a) - val(b)))
''',
        tests=lambda r: [lines(1, 'I + I'), lines(2, 'MMMCMXCVIII + I', 'MMMCMXCIX - MMMCMXCVIII'), lines(3, 'CDXLIV + CDXLIV', 'XC - XLIX', 'IV + V')] + [
            (lambda n: lines(n, *[(lambda x, y, op: f'{to_roman(x)} {op} {to_roman(y)}')(
                *(lambda x, y: (x, y, '+') if x + y <= 3999 and r.random() < 0.5 else ((max(x, y), min(x, y), '-') if x != y else (x, 1 if x > 1 else 2, '-' if x > 1 else '+')))(
                    r.randint(1, 3998), r.randint(1, r.choice([50, 500, 3998])))) for _ in range(n)]))(r.randint(1, 50)) for _ in range(5)],
    ),
    Problem(
        slug='numbers-in-words', title='Numbers in Words', level=3,
        statement='''<p>Write numbers in English words, the way you would on a cheque. Follow these rules exactly:</p>
<ul><li>0 to 19: <code>zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen</code>;</li>
<li>tens: <code>twenty thirty forty fifty sixty seventy eighty ninety</code>; 21 to 99 use a hyphen, like <code>forty-two</code>;</li>
<li>hundreds: <code>three hundred</code>, then a space and the rest if the rest is not zero: <code>three hundred five</code> (no "and");</li>
<li>thousands: the number of thousands in words, then <code>thousand</code>, then a space and the rest if it is not zero:
<code>twelve thousand three hundred forty-five</code>.</li></ul>
<p>Split the job: <code>below_100(n)</code>, <code>below_1000(n)</code> that uses it, and <code>words(n)</code> that uses
<code>below_1000</code> twice.</p>''',
        input='<p>The first line holds <code>q</code>. Each of the next <code>q</code> lines holds one number <code>n</code>.</p>',
        output='<p><code>q</code> lines: each number in words, in lowercase.</p>',
        constraints='<p>1 ≤ q ≤ 30; 0 ≤ n ≤ 999999.</p>',
        examples=[('5\n0\n42\n305\n12345\n700010\n', 'zero\nforty-two\nthree hundred five\ntwelve thousand three hundred forty-five\nseven hundred thousand ten\n')],
        hint='<p>Two lists do most of the work: one with the 20 words for 0 to 19 and one with the tens words. Handle zero only in <code>words</code>: '
             'inside the helpers, a zero part means "say nothing".</p>',
        solution=r'''
SMALL = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten',
         'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen']
TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety']

def below_100(n):
    if n < 20:
        return SMALL[n]
    if n % 10 == 0:
        return TENS[n // 10]
    return TENS[n // 10] + '-' + SMALL[n % 10]

def below_1000(n):
    if n < 100:
        return below_100(n)
    text = SMALL[n // 100] + ' hundred'
    if n % 100 != 0:
        text += ' ' + below_100(n % 100)
    return text

def words(n):
    if n < 1000:
        return below_1000(n)
    text = below_1000(n // 1000) + ' thousand'
    if n % 1000 != 0:
        text += ' ' + below_1000(n % 1000)
    return text

q = int(input())
for _ in range(q):
    print(words(int(input())))
''',
        alt=r'''
S = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split()
T = 'x x twenty thirty forty fifty sixty seventy eighty ninety'.split()

def say(n):
    parts = []
    if n >= 1000:
        parts.append(say(n // 1000) + ' thousand')
        n %= 1000
        if n == 0:
            return ' '.join(parts)
    if n >= 100:
        parts.append(S[n // 100] + ' hundred')
        n %= 100
        if n == 0:
            return ' '.join(parts)
    if n >= 20:
        parts.append(T[n // 10] + ('-' + S[n % 10] if n % 10 else ''))
    else:
        parts.append(S[n])
    return ' '.join(parts)

q = int(input())
for _ in range(q):
    print(say(int(input())))
''',
        tests=lambda r: [lines(1, 0), lines(1, 999999), lines(6, 10, 19, 20, 99, 100, 101), lines(5, 1000, 1001, 100000, 110000, 19019)] + [
            (lambda q: lines(q, *[r.randint(0, 10 ** r.randint(1, 6) - 1) for _ in range(q)]))(r.randint(1, 30)) for _ in range(5)],
    ),
    Problem(
        slug='tower-of-hanoi', title='Tower of Hanoi', level=3,
        statement='''<p>Three pegs, <code>A</code>, <code>B</code> and <code>C</code>. On peg <code>A</code> sit <code>n</code> disks of
different sizes, the largest (disk <code>n</code>) at the bottom and the smallest (disk 1) on top. Move the whole tower to
peg <code>C</code>. You may move only one disk at a time (the top disk of a peg), and a disk may never sit on a smaller one.</p>
<p>The recursive idea: to move <code>n</code> disks from <code>A</code> to <code>C</code>, first move the top
<code>n − 1</code> disks out of the way to <code>B</code>, then move disk <code>n</code> to <code>C</code>, then move the
<code>n − 1</code> disks from <code>B</code> onto it. Write <code>hanoi(n, source, target, spare)</code>.</p>''',
        input='<p>One line with <code>n</code>.</p>',
        output='<p>The number of moves on the first line, then one line per move in the form <code>disk k: X -&gt; Y</code>. '
               'Print the shortest solution (there is only one).</p>',
        constraints='<p>1 ≤ n ≤ 10.</p>',
        examples=[('2\n', '3\ndisk 1: A -> B\ndisk 2: A -> C\ndisk 1: B -> C\n'),
                  ('3\n', '7\ndisk 1: A -> C\ndisk 2: A -> B\ndisk 1: C -> B\ndisk 3: A -> C\ndisk 1: B -> A\ndisk 2: B -> C\ndisk 1: A -> C\n')],
        hint='<p>The base case is 0 disks: there is nothing to do. The pegs swap roles in the two recursive calls: which peg is the spare '
             'when you move the <code>n − 1</code> disks to <code>B</code>?</p>',
        solution=r'''
def hanoi(n, source, target, spare):
    if n == 0:
        return
    hanoi(n - 1, source, spare, target)
    print(f'disk {n}: {source} -> {target}')
    hanoi(n - 1, spare, target, source)

n = int(input())
print(2 ** n - 1)
hanoi(n, 'A', 'C', 'B')
''',
        alt=r'''
n = int(input())
moves = []
def solve(k, s, t, o, out):
    if k:
        solve(k - 1, s, o, t, out)
        out.append(f'disk {k}: {s} -> {t}')
        solve(k - 1, o, t, s, out)
solve(n, 'A', 'C', 'B', moves)
print(len(moves))
print('\n'.join(moves))
''',
        explanation='<p>The number of moves doubles (plus one) with every extra disk: <code>moves(n) = 2·moves(n − 1) + 1</code>, which is '
                    '<code>2<sup>n</sup> − 1</code>. With 64 disks that would take longer than the universe has existed, even at one move per second.</p>',
        tests=[str(n) for n in range(1, 11)],
    ),
    Problem(
        slug='subsets-hit-target', title='Subsets That Hit the Target', level=3,
        statement='''<p>You have <code>n</code> coins with the given values. In how many ways can you choose some of them (at least one)
so that their values add up to exactly <code>T</code>? Coins are different objects even when their values are equal, so
choosing the first 5 or the second 5 counts as two ways.</p>
<p>Recursion fits perfectly: for each coin in turn, either take it or leave it. Write
<code>count(i, remaining)</code>: the number of ways to make <code>remaining</code> using only coins
<code>i, i + 1, …</code>.</p>''',
        input='<p>The first line holds <code>n</code> and <code>T</code>. The second line holds the <code>n</code> coin values.</p>',
        output='<p>One integer: the number of ways (0 if there are none).</p>',
        constraints='<p>1 ≤ n ≤ 15; 1 ≤ T ≤ 1500; 1 ≤ each value ≤ 100.</p>',
        examples=[('4 10\n5 5 3 7\n', '2\n', '5 + 5, and 3 + 7.'), ('3 6\n1 2 3\n', '1\n')],
        hint='<p>Base cases: when <code>remaining</code> is 0 you have found one way; when you have run out of coins (or <code>remaining</code> '
             'went negative) there are none. Otherwise add the ways <em>with</em> coin <code>i</code> and the ways <em>without</em> it.</p>',
        solution=r'''
def count(coins, i, remaining):
    if remaining == 0:
        return 1
    if remaining < 0 or i == len(coins):
        return 0
    take = count(coins, i + 1, remaining - coins[i])
    leave = count(coins, i + 1, remaining)
    return take + leave

n, t = map(int, input().split())
coins = list(map(int, input().split()))
print(count(coins, 0, t))
''',
        alt=r'''
n, t = map(int, input().split())
c = list(map(int, input().split()))
ways = 0
for mask in range(1, 1 << n):
    if sum(c[i] for i in range(n) if mask >> i & 1) == t:
        ways += 1
print(ways)
''',
        explanation='<p>Because every value is at least 1 and the target is at least 1, the empty choice never counts, so the base case '
                    '"<code>remaining == 0</code> means one way" is exactly right. The recursion tries at most 2<sup>15</sup> = 32768 '
                    'choices, which is quick.</p>',
        tests=lambda r: [lines('1 1', 1), lines('1 2', 1), lines('15 15', ints([1] * 15)), lines('15 750', ints([100] * 15)), lines('15 1500', ints([100] * 15))] + [
            (lambda n: (lambda c: lines(f'{n} {r.randint(max(1, sum(c) // 4), max(1, sum(c) // 2))}', ints(c)))(rl(r, n, 1, r.choice([5, 10, 20, 100]))))(r.randint(8, 15))
            for _ in range(4)] + [lines('15 7', ints([1] * 15))],
    ),
    Problem(
        slug='depth-weighted-sum', title='Depth-Weighted Sum', level=3,
        statement='''<p>A list can hold numbers and other lists, which can hold more lists, and so on, like
<code>[1, [2, 3], [[4]]]</code>. The outer list is at depth 1, a list inside it at depth 2, and so on. Every number is
worth its value times the depth of the list it sits in directly. In the example: 1·1 + 2·2 + 3·2 + 4·3 = 23.</p>
<p>Find the deepest depth and the weighted sum. Use a recursive function that handles one list and calls itself on each
inner list:</p>
<pre>def weighted(lst, depth):
    ...</pre>
<p>Reading the input is easy: <code>eval(input())</code> turns the text into a real Python list. To test whether an item is a list,
use <code>type(x) == list</code>.</p>''',
        input='<p>One line: a nested list of integers in Python form.</p>',
        output='<p>Two integers on one line: the deepest depth (counting empty lists too), and the weighted sum.</p>',
        constraints='<p>The line is at most 2000 characters long; lists are nested at most 8 deep; every number is between −100 and 100.</p>',
        examples=[('[1, [2, 3], [[4]]]\n', '3 23\n'), ('[[], 5]\n', '2 5\n', 'The empty list inside still counts as depth 2.'), ('[]\n', '1 0\n')],
        hint='<p>Write two recursive functions, or one that returns a pair <code>(deepest, total)</code>. For a number, add <code>x * depth</code>; '
             'for a list, call the function with <code>depth + 1</code>.</p>',
        solution=r'''
def weighted(lst, depth):
    total = 0
    for x in lst:
        if type(x) == list:
            total += weighted(x, depth + 1)
        else:
            total += x * depth
    return total

def deepest(lst, depth):
    best = depth
    for x in lst:
        if type(x) == list:
            best = max(best, deepest(x, depth + 1))
    return best

data = eval(input())
print(deepest(data, 1), weighted(data, 1))
''',
        alt=r'''
s = input()
depth = best = total = 0
num = ''
for ch in s + ' ':
    if ch == '-' or ch.isdigit():
        num += ch
        continue
    if num:
        total += int(num) * depth
        num = ''
    if ch == '[':
        depth += 1
        best = max(best, depth)
    elif ch == ']':
        depth -= 1
print(best, total)
''',
        explanation='<p>The second solution needs no recursion at all: it reads the text character by character and keeps the current '
                    'depth as a counter that goes up at <code>[</code> and down at <code>]</code>.</p>',
        tests=lambda r: ['[7]', '[[[[[[[[]]]]]]]]', '[-100, [-100, [100]]]', '[[1, 2], [3, [4, [5, [6]]]], 7]', '[[], [[]], [[], [[3]]]]'] + [
            nested(r, 1) for _ in range(8)],
    ),
    Problem(
        slug='robot-on-a-grid', title='Robot on a Grid', level=3,
        statement='''<p>A robot stands on a grid at the cell marked <code>R</code>, facing north (up). Walls are <code>#</code>, free cells
are <code>.</code> (the robot\'s own cell is free too). It follows a string of commands:</p>
<ul><li><code>L</code>: turn 90° left; <code>R</code>: turn 90° right;</li>
<li><code>F</code>: step one cell forward. If that cell is a wall or outside the grid, the robot bumps and stays where it is.</li></ul>
<p>Report where it ends up, which way it faces, and how many times it bumped. Write small helpers, for example
<code>turn_left(facing)</code>, <code>turn_right(facing)</code>, <code>ahead(r, c, facing)</code> and
<code>is_free(grid, r, c)</code>, so the main loop reads like the rules.</p>''',
        input='<p>The first line holds <code>n</code> and <code>m</code>. The next <code>n</code> lines hold the grid. The last line holds the commands.</p>',
        output='<p>One line: the robot\'s final row and column (counted from 1, row 1 at the top), its direction (<code>N</code>, <code>E</code>, '
               '<code>S</code> or <code>W</code>), and the number of bumps.</p>',
        constraints='<p>1 ≤ n, m ≤ 20; there is exactly one <code>R</code>; 1 ≤ number of commands ≤ 200.</p>',
        examples=[('3 4\n....\n.#..\nR...\nFFRFFFF\n', '1 4 E 1\n', 'Two steps up to the top-left corner, a right turn to face east, '
                   'then three steps to the top-right corner. The last <code>F</code> would leave the grid, so it is a bump.')],
        hint='<p>Keep the directions in a list <code>[\'N\', \'E\', \'S\', \'W\']</code> and the facing as an index into it: turning right is '
             '<code>+1</code>, turning left is <code>+3</code>, both <code>% 4</code>. A matching list of steps <code>(−1, 0), (0, 1), (1, 0), (0, −1)</code> '
             'says how row and column change.</p>',
        solution=r'''
DIRS = ['N', 'E', 'S', 'W']
STEPS = [(-1, 0), (0, 1), (1, 0), (0, -1)]

def turn_left(facing):
    return (facing + 3) % 4

def turn_right(facing):
    return (facing + 1) % 4

def ahead(r, c, facing):
    dr, dc = STEPS[facing]
    return r + dr, c + dc

def is_free(grid, r, c):
    return 0 <= r < len(grid) and 0 <= c < len(grid[0]) and grid[r][c] != '#'

n, m = map(int, input().split())
grid = [input() for _ in range(n)]
for i in range(n):
    if 'R' in grid[i]:
        r, c = i, grid[i].index('R')
commands = input().strip()
facing = 0
bumps = 0
for cmd in commands:
    if cmd == 'L':
        facing = turn_left(facing)
    elif cmd == 'R':
        facing = turn_right(facing)
    else:
        nr, nc = ahead(r, c, facing)
        if is_free(grid, nr, nc):
            r, c = nr, nc
        else:
            bumps += 1
print(r + 1, c + 1, DIRS[facing], bumps)
''',
        alt=r'''
n, m = map(int, input().split())
g = [input() for _ in range(n)]
pos = [(i, j) for i in range(n) for j in range(m) if g[i][j] == 'R'][0]
x, y = pos
dx, dy = -1, 0
b = 0
for ch in input().strip():
    if ch == 'R':
        dx, dy = dy, -dx
    elif ch == 'L':
        dx, dy = -dy, dx
    else:
        a, c = x + dx, y + dy
        if 0 <= a < n and 0 <= c < m and g[a][c] != '#':
            x, y = a, c
        else:
            b += 1
name = {(-1, 0): 'N', (0, 1): 'E', (1, 0): 'S', (0, -1): 'W'}[(dx, dy)]
print(x + 1, y + 1, name, b)
''',
        tests=lambda r: [lines('1 1', 'R', 'F'), lines('1 1', 'R', 'LLLLR'), lines('2 2', 'R#', '##', 'FRFRFRF'), lines('3 3', '...', '.R.', '...', 'FFFFRFFFFRFFFFRFFFF')] + [
            robot_case(r, r.randint(1, 20), r.randint(1, 20), r.randint(1, 200)) for _ in range(5)],
    ),
    Problem(
        slug='rock-paper-scissors-league', title='Rock-Paper-Scissors League', level=3,
        statement='''<p>In a rock-paper-scissors league every player has written down a fixed plan: a string of moves
(<code>R</code> rock, <code>P</code> paper, <code>S</code> scissors). Every pair of players plays one match. In round
<code>i</code> of a match, both players play the <code>i</code>-th move of their plans. Rock beats scissors, scissors
beat paper, paper beats rock; equal moves are a draw.</p>
<p>Whoever wins more rounds wins the match and gets 3 points; if they win the same number of rounds, each gets 1 point.
Print the final table: most points first, and players with equal points in alphabetical order.</p>
<p>Good helpers: <code>beats(a, b)</code> for one round, <code>play_match(plan1, plan2)</code> returning both players\'
points as a pair, and a sort key for the table.</p>''',
        input='<p>The first line holds <code>n</code>. Each of the next <code>n</code> lines holds a player\'s name and plan. All plans have the same length.</p>',
        output='<p><code>n</code> lines: each player\'s name and points, in table order.</p>',
        constraints='<p>2 ≤ n ≤ 12; names are different, lowercase, 1 to 10 letters; plans are 1 to 20 moves long.</p>',
        examples=[('3\nann RRP\nbob SPP\ncal PSR\n', 'ann 4\nbob 4\ncal 0\n',
                   'ann against bob: bob\'s paper beats rock once, ann\'s rock beats scissors once, and P against P is a draw, so it is 1 round each: '
                   'a draw, 1 point each. ann beats cal 2 rounds to 1, and so does bob. ann and bob both have 4 points, so they go in alphabetical order.')],
        hint='<p>A dictionary such as <code>{\'R\': \'S\', \'S\': \'P\', \'P\': \'R\'}</code> says what each move beats. Collect points in a '
             'dictionary from name to points, and sort the names with a key like <code>lambda name: (-points[name], name)</code>.</p>',
        solution=r'''
WINS_AGAINST = {'R': 'S', 'S': 'P', 'P': 'R'}

def beats(a, b):
    return WINS_AGAINST[a] == b

def play_match(plan1, plan2):
    won1 = won2 = 0
    for a, b in zip(plan1, plan2):
        if beats(a, b):
            won1 += 1
        elif beats(b, a):
            won2 += 1
    if won1 > won2:
        return 3, 0
    if won2 > won1:
        return 0, 3
    return 1, 1

n = int(input())
names = []
plans = {}
for _ in range(n):
    name, plan = input().split()
    names.append(name)
    plans[name] = plan
points = {name: 0 for name in names}
for i in range(n):
    for j in range(i + 1, n):
        a, b = names[i], names[j]
        pa, pb = play_match(plans[a], plans[b])
        points[a] += pa
        points[b] += pb
for name in sorted(names, key=lambda name: (-points[name], name)):
    print(name, points[name])
''',
        alt=r'''
n = int(input())
P = [input().split() for _ in range(n)]
pts = [0] * n
order = 'RSP'
for i in range(n):
    for j in range(n):
        if i == j:
            continue
        s = 0
        for a, b in zip(P[i][1], P[j][1]):
            d = (order.index(b) - order.index(a)) % 3
            s += 1 if d == 1 else (-1 if d == 2 else 0)
        pts[i] += 3 if s > 0 else (1 if s == 0 else 0)
rows = sorted(zip(pts, [p[0] for p in P]), key=lambda t: (-t[0], t[1]))
for p, name in rows:
    print(name, p)
''',
        tests=lambda r: [lines(2, 'a R', 'b R'), lines(2, 'zed P', 'amy R'), lines(3, 'x RPS', 'y PSR', 'z SRP')] + [
            (lambda n, k: lines(n, *[f'{nm} {"".join(r.choice("RPS") for _ in range(k))}' for nm in r.sample(
                ['ann', 'bob', 'cal', 'dee', 'eve', 'fin', 'gus', 'hal', 'ivy', 'jo', 'kim', 'lu', 'max', 'ned', 'olga', 'pat'], n)]))(r.randint(2, 12), r.randint(1, 20))
            for _ in range(6)],
    ),
    Problem(
        slug='kaprekar-routine', title='Kaprekar\'s Routine', level=3,
        statement='''<p>Take a four-digit number whose digits are not all the same. Arrange its digits from largest to smallest to
get a big number, and from smallest to largest to get a small number (keep leading zeros, so 4 digits always), and subtract.
Repeat with the result. Amazingly, you always reach <strong>6174</strong> within 7 steps, and then you stay there.</p>
<p>Print each subtraction until the result is 6174. If you start at 6174, no steps are done. Write helpers like
<code>four_digits(n)</code> (the digits as a 4-character string, with leading zeros), <code>biggest(n)</code>,
<code>smallest(n)</code> and <code>step(n)</code>.</p>''',
        input='<p>One line with the starting number <code>n</code>.</p>',
        output='<p>One line per step in the form <code>big - small = result</code>, each number written with exactly 4 digits. '
               'Then a last line with the number of steps.</p>',
        constraints='<p>1000 ≤ n ≤ 9999, and the digits of <code>n</code> are not all equal.</p>',
        examples=[('3524\n', '5432 - 2345 = 3087\n8730 - 0378 = 8352\n8532 - 2358 = 6174\n3\n'),
                  ('2111\n', '2111 - 1112 = 0999\n9990 - 0999 = 8991\n9981 - 1899 = 8082\n8820 - 0288 = 8532\n8532 - 2358 = 6174\n5\n',
                   'The first result is 999, which must be written <code>0999</code>: its digits are 0, 9, 9 and 9.')],
        hint='<p><code>f\'{n:04d}\'</code> writes a number with leading zeros. <code>\'\'.join(sorted(s, reverse=True))</code> arranges the digits of a string from largest to smallest.</p>',
        solution=r'''
def four_digits(n):
    return f'{n:04d}'

def biggest(n):
    return int(''.join(sorted(four_digits(n), reverse=True)))

def smallest(n):
    return int(''.join(sorted(four_digits(n))))

def step(n):
    return biggest(n) - smallest(n)

n = int(input())
steps = 0
while n != 6174:
    big, small = biggest(n), smallest(n)
    n = step(n)
    steps += 1
    print(f'{big:04d} - {small:04d} = {n:04d}')
print(steps)
''',
        alt=r'''
n = int(input())
k = 0
while n != 6174:
    d = sorted([n // 1000, n // 100 % 10, n // 10 % 10, n % 10])
    lo = d[0] * 1000 + d[1] * 100 + d[2] * 10 + d[3]
    hi = d[3] * 1000 + d[2] * 100 + d[1] * 10 + d[0]
    n = hi - lo
    k += 1
    print('%04d - %04d = %04d' % (hi, lo, n))
print(k)
''',
        explanation='<p>Leading zeros matter: after 2111 the result is 999, but it must be treated as <code>0999</code>, which gives '
                    '9990 − 0999 next. Without the zero you would get 999 − 999 = 0 and be stuck.</p>',
        tests=['6174', '1000', '9998', '2111', '1112', '6175', '4176', '9831', '5500', '1234'],
    ),
    Problem(
        slug='huge-powers', title='Huge Powers, Quickly', level=3,
        statement='''<p>Compute <code>a<sup>b</sup> mod m</code> (the remainder of <code>a<sup>b</sup></code> divided by <code>m</code>)
when <code>b</code> can be as big as 10<sup>18</sup>. Multiplying <code>a</code> by itself <code>b</code> times would take
far too long, so use recursion and halve the exponent each time:</p>
<ul><li><code>a<sup>0</sup> = 1</code>;</li>
<li>if <code>b</code> is even, <code>a<sup>b</sup> = (a<sup>b/2</sup>)<sup>2</sup></code>;</li>
<li>if <code>b</code> is odd, <code>a<sup>b</sup> = (a<sup>b//2</sup>)<sup>2</sup> · a</code>.</li></ul>
<p>Take <code>% m</code> after every multiplication so the numbers stay small. Write <code>power_mod(a, b, m)</code> yourself (Python\'s
built-in <code>pow(a, b, m)</code> does this too, but the point is to see how).</p>''',
        input='<p>The first line holds <code>q</code>. Each of the next <code>q</code> lines holds <code>a</code>, <code>b</code> and <code>m</code>.</p>',
        output='<p><code>q</code> lines: <code>a<sup>b</sup> mod m</code> for each.</p>',
        constraints='<p>1 ≤ q ≤ 50; 0 ≤ a ≤ 10<sup>9</sup>; 0 ≤ b ≤ 10<sup>18</sup>; 1 ≤ m ≤ 10<sup>9</sup>.</p>',
        examples=[('4\n2 10 1000\n3 0 7\n5 3 1\n7 1000000000000000000 13\n', '24\n1\n0\n9\n', '2<sup>10</sup> = 1024. Anything mod 1 is 0.')],
        hint='<p>Call <code>power_mod(a, b // 2, m)</code> <em>once</em>, store it in a variable, and square that. Calling it twice would throw away '
             'all the speed. How deep does the recursion go for <code>b = 10<sup>18</sup></code>?</p>',
        solution=r'''
def power_mod(a, b, m):
    if b == 0:
        return 1 % m
    half = power_mod(a, b // 2, m)
    result = half * half % m
    if b % 2 == 1:
        result = result * a % m
    return result

q = int(input())
for _ in range(q):
    a, b, m = map(int, input().split())
    print(power_mod(a, b, m))
''',
        alt=r'''
q = int(input())
for _ in range(q):
    a, b, m = map(int, input().split())
    print(pow(a, b, m))
''',
        explanation='<p>Each call halves <code>b</code>, so even <code>b = 10<sup>18</sup></code> needs only about 60 calls. The trap is the base case: '
                    'when <code>m = 1</code> the answer is 0, not 1, which is why it returns <code>1 % m</code>.</p>',
        tests=lambda r: [lines(1, '0 0 1'), lines(2, '0 0 5', '0 5 5'), lines(2, '1000000000 1000000000000000000 1000000000', '999999999 999999999999999999 999999937')] + [
            (lambda q: lines(q, *[f'{r.randint(0, 10 ** 9)} {r.randint(0, 10 ** r.randint(1, 18))} {r.randint(1, 10 ** r.randint(1, 9))}' for _ in range(q)]))(r.randint(1, 50))
            for _ in range(6)],
    ),
    Problem(
        slug='any-base-to-any-base', title='From Any Base to Any Base', level=3,
        statement='''<p>Convert numbers between bases from 2 to 36. The digits are <code>0</code>–<code>9</code> and then
<code>A</code>–<code>Z</code> for 10 to 35, so in base 16, <code>FF</code> is 255.</p>
<p>Go through base 10 in the middle, with two helpers: <code>to_value(text, base)</code> turns digits into a number, and
<code>to_text(n, base)</code> turns a number into digits. Write <code>to_text</code> <strong>recursively</strong>: the
digits of <code>n</code> are the digits of <code>n // base</code> followed by the single digit <code>n % base</code>.</p>''',
        input='<p>The first line holds <code>q</code>. Each of the next <code>q</code> lines holds a number written in base <code>a</code>, then <code>a</code>, then <code>b</code>.</p>',
        output='<p><code>q</code> lines: the number written in base <code>b</code>, with capital letters and no leading zeros (zero is <code>0</code>).</p>',
        constraints='<p>1 ≤ q ≤ 50; 2 ≤ a, b ≤ 36; the input numbers use capital letters, have no leading zeros, and are less than 2<sup>60</sup>.</p>',
        examples=[('4\nFF 16 2\n1010 2 10\n255 10 36\n0 7 3\n', '11111111\n10\n73\n0\n', '255 = 7·36 + 3.')],
        hint='<p><code>DIGITS = \'0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ\'</code>: <code>DIGITS[v]</code> is the digit for value <code>v</code>, and '
             '<code>DIGITS.index(ch)</code> is the value of digit <code>ch</code>. The base case of <code>to_text</code> is a number smaller than the base.</p>',
        solution=r'''
DIGITS = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ'

def to_value(text, base):
    n = 0
    for ch in text:
        n = n * base + DIGITS.index(ch)
    return n

def to_text(n, base):
    if n < base:
        return DIGITS[n]
    return to_text(n // base, base) + DIGITS[n % base]

q = int(input())
for _ in range(q):
    text, a, b = input().split()
    print(to_text(to_value(text, int(a)), int(b)))
''',
        alt=r'''
D = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ'
q = int(input())
for _ in range(q):
    s, a, b = input().split()
    n, b = int(s, int(a)), int(b)
    out = ''
    while True:
        out = D[n % b] + out
        n //= b
        if n == 0:
            break
    print(out)
''',
        tests=lambda r: [lines(1, '0 2 36'), lines(1, 'Z 36 2'), lines(2, '1 2 2', '10 36 10'), lines(1, f'{(1 << 60) - 1:X} 16 36')] + [
            (lambda q: lines(q, *[(lambda n, a: f'{(lambda f: f(f, n, a))(lambda f, n, a: "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ"[n] if n < a else f(f, n // a, a) + "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ"[n % a])} {a} {r.randint(2, 36)}')(
                r.randint(0, 2 ** r.randint(1, 59)), r.randint(2, 36)) for _ in range(q)]))(r.randint(1, 50)) for _ in range(5)],
    ),
    Problem(
        slug='vending-machine', title='The Vending Machine', level=3,
        statement='''<p>Program a vending machine. It holds some products, each with a code, a name, a price and a stock count.
It keeps a <em>credit</em>, which starts at 0. Commands and what the machine prints:</p>
<table>
<tr><th>command</th><th>what happens</th><th>prints</th></tr>
<tr><td><code>coin c</code></td><td>coins worth 5, 10, 25 or 100 are added to the credit; anything else is not</td><td><code>credit X</code>, or <code>rejected c</code></td></tr>
<tr><td><code>buy CODE</code></td><td>see below</td><td>one line</td></tr>
<tr><td><code>refund</code></td><td>the credit is paid back and becomes 0</td><td><code>refund X</code></td></tr>
</table>
<p>For <code>buy CODE</code>, check in this order: unknown code → <code>no such item</code>; stock 0 → <code>sold out</code>;
credit smaller than the price → <code>need X more</code> (X is the missing amount); otherwise the stock goes down by 1,
the price is taken from the credit, and the machine prints <code>here is NAME, credit X</code>.</p>
<p>Write one function per command. Keep the products in a dictionary from code to a list <code>[name, price, stock]</code>:
a function that changes <code>stock</code> inside that list changes it for the whole program, while the credit, a number,
has to be passed in and returned.</p>''',
        input='<p>The first line holds <code>k</code>, then <code>k</code> lines <code>CODE name price stock</code>. Then a line with <code>q</code>, '
              'and <code>q</code> command lines.</p>',
        output='<p>One line per command, as described.</p>',
        constraints='<p>1 ≤ k ≤ 10; codes like <code>A1</code> are different; names are single words; 5 ≤ price ≤ 300; 0 ≤ stock ≤ 5; '
                    '1 ≤ q ≤ 100; coin values are between 1 and 200.</p>',
        examples=[('2\nA1 crisps 60 1\nB2 water 45 3\n8\ncoin 25\ncoin 3\nbuy A1\ncoin 100\nbuy A1\nbuy A1\nbuy C9\nrefund\n',
                   'credit 25\nrejected 3\nneed 35 more\ncredit 125\nhere is crisps, credit 65\nsold out\nno such item\nrefund 65\n')],
        hint='<p>Functions such as <code>insert_coin(credit, c)</code> and <code>buy(products, code, credit)</code> can each return the new credit '
             'together with the line to print. Then the main loop just reads a command, calls the right function and prints.</p>',
        solution=r'''
COINS = (5, 10, 25, 100)

def insert_coin(credit, c):
    if c in COINS:
        credit += c
        return credit, f'credit {credit}'
    return credit, f'rejected {c}'

def buy(products, code, credit):
    if code not in products:
        return credit, 'no such item'
    item = products[code]
    name, price, stock = item
    if stock == 0:
        return credit, 'sold out'
    if credit < price:
        return credit, f'need {price - credit} more'
    item[2] -= 1
    credit -= price
    return credit, f'here is {name}, credit {credit}'

def refund(credit):
    return 0, f'refund {credit}'

k = int(input())
products = {}
for _ in range(k):
    code, name, price, stock = input().split()
    products[code] = [name, int(price), int(stock)]
credit = 0
q = int(input())
for _ in range(q):
    parts = input().split()
    if parts[0] == 'coin':
        credit, message = insert_coin(credit, int(parts[1]))
    elif parts[0] == 'buy':
        credit, message = buy(products, parts[1], credit)
    else:
        credit, message = refund(credit)
    print(message)
''',
        alt=r'''
k = int(input())
name, price, stock = {}, {}, {}
for _ in range(k):
    c, nm, p, s = input().split()
    name[c], price[c], stock[c] = nm, int(p), int(s)
cr = 0
out = []
for _ in range(int(input())):
    w = input().split()
    if w[0] == 'coin':
        v = int(w[1])
        if v in (5, 10, 25, 100):
            cr += v
            out.append('credit %d' % cr)
        else:
            out.append('rejected %d' % v)
    elif w[0] == 'refund':
        out.append('refund %d' % cr)
        cr = 0
    else:
        c = w[1]
        if c not in name:
            out.append('no such item')
        elif stock[c] <= 0:
            out.append('sold out')
        elif cr < price[c]:
            out.append('need %d more' % (price[c] - cr))
        else:
            stock[c] -= 1
            cr -= price[c]
            out.append('here is %s, credit %d' % (name[c], cr))
print('\n'.join(out))
''',
        explanation='<p>Notice the two kinds of state. The stock lives in a list inside the dictionary, so <code>item[2] -= 1</code> inside '
                    '<code>buy</code> changes the program\'s data directly. The credit is a plain number, so every function returns the new '
                    'credit and the main loop stores it.</p>',
        tests=lambda r: [lines(1, 'A1 gum 5 0', 2, 'buy A1', 'refund'), lines(1, 'Z9 tea 300 1', 4, 'coin 100', 'coin 100', 'coin 100', 'buy Z9'),
                         lines(1, 'A1 gum 5 1', 3, 'coin 200', 'coin 1', 'refund')] + [
            (lambda items: lines(len(items), *[f'{c} {nm} {p} {s}' for c, nm, p, s in items], (q := r.randint(10, 100)),
                                 *[r.choice([f'coin {r.choice([5, 10, 25, 100, 100, r.randint(1, 200)])}', f'coin {r.choice([25, 100])}',
                                             f'buy {r.choice([it[0] for it in items] + ["Q7"])}', f'buy {r.choice([it[0] for it in items])}', 'refund'])
                                   for _ in range(q)]))(
                [(f'{L}{r.randint(1, 9)}', nm, r.randint(1, 60) * 5, r.randint(0, 5)) for L, nm in zip('ABCDEFGHIJ', r.sample(
                    ['crisps', 'water', 'juice', 'gum', 'cookie', 'apple', 'soda', 'nuts', 'candy', 'tea', 'cocoa', 'pretzel'], r.randint(1, 10)))])
            for _ in range(6)],
    ),
]
