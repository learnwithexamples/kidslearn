"""LearnCamp Class 9 — Function introduction: syntax, arguments, return values, and lots of practice."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / 'tools'))
from lc import Problem, lines, ints  # noqa: E402


# ── Helpers for building tests ───────────────────────────────────────────
def rl(r, n, lo, hi):
    """n random integers in [lo, hi]."""
    return [r.randint(lo, hi) for _ in range(n)]


def many(r, k, make):
    """A test with k on the first line and k generated lines after it."""
    return lines(k, *[make() for _ in range(k)])


def grid(r, n, m, lo, hi):
    return [ints(rl(r, m, lo, hi)) for _ in range(n)]


WORDS = ['apple', 'bridge', 'cloud', 'dragon', 'eagle', 'forest', 'garden', 'house', 'island', 'jungle', 'kite',
         'lemon', 'mountain', 'night', 'ocean', 'planet', 'queen', 'river', 'storm', 'tiger', 'umbrella', 'valley',
         'window', 'yellow', 'zebra', 'string', 'school', 'three', 'smile', 'chair', 'egg', 'ice', 'under', 'art',
         'play', 'green', 'shrimp', 'a', 'i', 'up', 'to', 'the', 'and', 'python', 'function', 'return']
NAMES = ['Ada', 'Ben', 'Chen', 'Dina', 'Eli', 'Fatima', 'Gus', 'Hana', 'Ivan', 'Jo', 'Kira', 'Leo', 'Mia', 'Noor',
         'Omar', 'Pia', 'Quinn', 'Rosa', 'Sam', 'Tariq', 'Uma', 'Vik', 'Wen', 'Xena', 'Yuki', 'Zed']
NOUNS = ['cat', 'box', 'bus', 'baby', 'boy', 'dish', 'watch', 'key', 'city', 'fox', 'day', 'glass', 'book', 'buzz',
         'party', 'toy', 'peach', 'brush', 'story', 'tree', 'quiz', 'lunch', 'monkey', 'berry', 'class', 'wish',
         'pony', 'tax', 'dog', 'ray', 'fly', 'bench', 'kiss', 'guy', 'puppy', 'star']


def sudoku(r):
    """A valid, shuffled sudoku solution as a list of 9 lists."""
    g = [[(3 * (i % 3) + i // 3 + j) % 9 for j in range(9)] for i in range(9)]
    relabel = list(range(1, 10))
    r.shuffle(relabel)
    g = [[relabel[v] for v in row] for row in g]
    bands = [0, 1, 2]
    r.shuffle(bands)
    rows = []
    for b in bands:
        inner = [0, 1, 2]
        r.shuffle(inner)
        rows += [g[3 * b + k] for k in inner]
    if r.random() < 0.5:
        rows = [list(col) for col in zip(*rows)]
    return rows


def sudoku_text(g):
    return lines(*[ints(row) for row in g])


def sudoku_broken(r, kind):
    g = sudoku(r)
    if kind == 'rows-across-bands':          # rows and columns stay fine, boxes break
        g[0], g[3] = g[3], g[0]
    elif kind == 'cols-across-bands':
        for row in g:
            row[1], row[7] = row[7], row[1]
    elif kind == 'swap-in-row':              # rows stay fine, columns and boxes break
        i = r.randrange(9)
        g[i][0], g[i][8] = g[i][8], g[i][0]
    elif kind == 'swap-in-col':
        j = r.randrange(9)
        g[0][j], g[8][j] = g[8][j], g[0][j]
    else:                                    # one cell changed
        i, j = r.randrange(9), r.randrange(9)
        g[i][j] = g[i][j] % 9 + 1
    return sudoku_text(g)


def bowling_game(r, strike=0.3):
    """The rolls of one complete, valid game of ten-pin bowling."""
    def first():
        return 10 if r.random() < strike else r.randint(0, 10)
    rolls = []
    for _ in range(9):
        a = first()
        rolls.append(a)
        if a < 10:
            rolls.append(10 - a if r.random() < 0.3 else r.randint(0, 10 - a))
    a = first()
    rolls.append(a)
    if a == 10:
        b = first()
        rolls.append(b)
        rolls.append(first() if b == 10 else r.randint(0, 10 - b))
    else:
        b = 10 - a if r.random() < 0.4 else r.randint(0, 10 - a)
        rolls.append(b)
        if a + b == 10:
            rolls.append(first())
    return ints(rolls)


CLASS = dict(
    id=9,
    title='Function Introduction',
    blurb='Function syntax, arguments and return values, practised step by step: answer many queries with one function, pass lists and matrices in, and search with a checker.',
    summary='''
<p>A <strong>function</strong> is a small named machine: values go in, an answer comes out. This class slows down
and drills the three parts every function has, until writing one feels as easy as writing a loop:</p>
<ul>
    <li><strong>Syntax</strong>: the <code>def</code> line, the colon, the indented body, and the call.</li>
    <li><strong>Arguments</strong>: how the values in a call are matched to the parameters, default values,
        and naming an argument in the call.</li>
    <li><strong>Return values</strong>: <code>return</code> hands the answer back; without it you get <code>None</code>.
        A function can return a number, text, <code>True</code>/<code>False</code>, a list, a matrix, or several values at once.</li>
</ul>
<p>Then we use functions the way judged problems expect:</p>
<ul>
    <li>The <em>query pattern</em>: read <code>q</code>, then call one function <code>q</code> times and print each answer.</li>
    <li>Passing a list or a whole matrix into a function, and getting a new matrix back.</li>
    <li>Functions that call other functions, and brute-force searches built around a small "is this one right?" checker.</li>
</ul>''',
    tutorial=[
        dict(h='The shape of a function', html='''
<p>You already <em>call</em> functions all the time: <code>print(...)</code>, <code>len(...)</code>,
<code>int(...)</code>. To make your own, write a <strong>definition</strong>:</p>
<pre class="try">def square(x):
    return x * x

print(square(5))
print(square(12))</pre>
<table>
<tr><th>Piece</th><th>What it does</th></tr>
<tr><td><code>def</code></td><td>says "here comes a function definition"</td></tr>
<tr><td><code>square</code></td><td>the name you choose; you call the function by this name</td></tr>
<tr><td><code>(x)</code></td><td>the <strong>parameter</strong>: a name for the value that will be passed in</td></tr>
<tr><td><code>:</code></td><td>ends the first line, exactly like <code>if</code> and <code>for</code></td></tr>
<tr><td>indented lines</td><td>the <strong>body</strong>: the steps that run on each call</td></tr>
<tr><td><code>return</code></td><td>hands the answer back to whoever called</td></tr>
</table>
<p>Defining a function runs nothing. It only teaches Python a new word. The body runs each time you
<strong>call</strong> the function by writing its name with brackets. A call such as <code>square(5)</code> is
replaced by the value that comes back, so you can print it, store it, or use it in a bigger expression:</p>
<pre class="try">def square(x):
    return x * x

a = square(3)
b = square(4)
print(a + b)
print(square(square(2)))      # the inner call runs first: square(4)</pre>
<div class="lc-key">Python reads a program from top to bottom, so the <code>def</code> must come <em>before</em>
the first call. Put your functions at the top and the main program (reading input, printing) underneath.</div>
<div class="lc-warn">Two mistakes that everybody makes once: forgetting the colon at the end of the
<code>def</code> line, and forgetting the brackets in the call. <code>print(square)</code> does not call anything;
it shows the function itself.</div>'''),
        dict(h='Arguments: getting values in', html='''
<p>The values you write in a call are the <strong>arguments</strong>. They are copied into the parameters
<em>in order</em>: first argument to first parameter, second to second.</p>
<pre class="try">def describe(name, age):
    return name + ' is ' + str(age)

print(describe('Mia', 11))
print(describe('Omar', 9))</pre>
<p>Order matters. This function subtracts, so swapping the arguments changes the answer:</p>
<pre class="try">def gap(a, b):
    return a - b

print(gap(10, 3))
print(gap(3, 10))</pre>
<p>The number of arguments must match the number of parameters, otherwise Python stops with a
<code>TypeError</code>. Run this and read the last line of the message:</p>
<pre class="try">def gap(a, b):
    return a - b

print(gap(10))</pre>
<p>A function may have no parameters at all (the brackets stay), or many:</p>
<pre class="try">def line():
    return '-' * 20

def volume(length, width, height):
    return length * width * height

print(line())
print(volume(2, 3, 4))
print(line())</pre>
<p>An argument can be any expression. Python works out its value first and passes the result:</p>
<pre class="try">def double(x):
    return 2 * x

n = 7
print(double(n + 1))
print(double(double(n)))</pre>
<div class="lc-key">Parameters are ordinary variables that exist only while the function runs. Changing a number
or a string parameter inside the function never changes the caller's variable.</div>'''),
        dict(h='Return values: getting the answer out', html='''
<p><code>return</code> does two things: it ends the function <em>at once</em> and it hands a value back. Printing
inside a function only shows something on the screen. The caller gets nothing it can use:</p>
<pre class="try">def add_print(a, b):
    print(a + b)

def add_return(a, b):
    return a + b

x = add_print(2, 3)
y = add_return(2, 3)
print('x is', x)
print('y is', y)
print(add_return(1, 1) * 10)</pre>
<p>A function without a <code>return</code> gives back the special value <code>None</code>. If you ever see
<code>None</code> printed, or an error mentioning <code>NoneType</code>, look for a function that forgot to return.</p>
<p>Because <code>return</code> ends the function, you can leave early as soon as you know the answer. Nothing
after the <code>return</code> that runs is executed:</p>
<pre class="try">def grade(score):
    if score &gt;= 90:
        return 'gold'
    if score &gt;= 70:
        return 'silver'
    return 'bronze'

for s in [95, 70, 12]:
    print(s, grade(s))</pre>
<p>A function that answers a yes/no question returns <code>True</code> or <code>False</code>. A comparison already
<em>is</em> one of those two values, so you can return it directly, and the call reads nicely in an <code>if</code>:</p>
<pre class="try">def is_teen(age):
    return 13 &lt;= age &lt;= 19

print(is_teen(15), is_teen(30))
if is_teen(13):
    print('thirteen counts')</pre>
<div class="lc-key">Rule of thumb: functions <strong>compute and return</strong>; the main program
<strong>reads and prints</strong>. A function that returns its answer can be reused, combined and tested.
One that prints can only be looked at.</div>'''),
        dict(h='Default values and named arguments', html='''
<p>A parameter can have a <strong>default value</strong>. If the call leaves that argument out, the default is used:</p>
<pre class="try">def power(base, exp=2):
    result = 1
    for _ in range(exp):
        result *= base
    return result

print(power(5))        # exp is 2
print(power(5, 3))     # exp is 3</pre>
<p>You may also <strong>name</strong> an argument in the call. Then the order no longer matters, and the call
explains itself:</p>
<pre class="try">def ticket(price, discount=0, fee=1):
    return price - discount + fee

print(ticket(20))
print(ticket(20, 5))
print(ticket(20, fee=3))
print(ticket(price=20, fee=0, discount=5))</pre>
<p>Defaults are handy when the input sometimes gives a value and sometimes does not. Split the line and look at
how many parts you got:</p>
<pre class="try" data-input="3\\n10\\n10 3\\n7 2">def total(n, step=1):
    s = 0
    for x in range(step, n + 1, step):
        s += x
    return s

q = int(input())
for _ in range(q):
    parts = list(map(int, input().split()))
    if len(parts) == 1:
        print(total(parts[0]))
    else:
        print(total(parts[0], parts[1]))</pre>
<div class="lc-warn">Parameters with a default must come <em>after</em> the ones without:
<code>def f(a, b=1)</code> is fine, <code>def f(a=1, b)</code> is a syntax error.</div>'''),
        dict(h='Returning more than one value', html='''
<p>Put commas between the values after <code>return</code> and the function gives back all of them. The caller
unpacks them into separate variables, in the same order:</p>
<pre class="try">def share(sweets, children):
    each = sweets // children
    left = sweets % children
    return each, left

e, l = share(23, 4)
print('each child gets', e, 'and', l, 'are left')

print(share(10, 5))       # without unpacking you see the pair itself</pre>
<pre class="try">def smallest_and_largest(nums):
    lo = hi = nums[0]
    for x in nums:
        if x &lt; lo:
            lo = x
        if x &gt; hi:
            hi = x
    return lo, hi

low, high = smallest_and_largest([4, 9, -2, 7])
print(low, high)</pre>
<div class="lc-key">The number of names on the left of <code>=</code> must equal the number of values returned,
otherwise you get <code>ValueError: too many values to unpack</code> (or "not enough").</div>'''),
        dict(h='One function, many questions', html='''
<p>Many judged problems have this shape: the first line holds a number <code>q</code>, then come <code>q</code>
lines, each with one question. Write a function that answers <em>one</em> question; the main program is then
only a short loop:</p>
<pre class="try" data-input="3\\n0 1\\n100 1\\n50 2">def convert(amount, kind):
    if kind == 1:                      # centimetres to inches
        return amount / 2.54
    return amount * 2.54               # inches to centimetres

q = int(input())
for _ in range(q):
    parts = input().split()
    amount = float(parts[0])
    kind = int(parts[1])
    print(f'{convert(amount, kind):.3f}')</pre>
<p>Three things to notice:</p>
<ul>
    <li><code>float(...)</code> reads a number that may have a decimal point; <code>int(...)</code> reads a whole number.
        Here one line holds one of each, so split it first and convert the parts separately.</li>
    <li>The function returns the full, unrounded number. Rounding is a <em>printing</em> job:
        <code>f'{value:.3f}'</code> shows exactly three decimal places.</li>
    <li>The function knows nothing about <code>input</code> or <code>print</code>. You could test it alone with
        <code>print(convert(2.54, 1))</code>.</li>
</ul>
<p>Whole-number questions work the same way. <code>%</code> is the remainder ("mod"):</p>
<pre class="try" data-input="2\\n17 5\\n20 4">def leftover(a, b):
    return a % b

q = int(input())
for _ in range(q):
    a, b = map(int, input().split())
    print(leftover(a, b))</pre>
<div class="lc-key">Read the statement for the exact output format: how many decimals, one answer per line,
spaces between numbers. The judge compares your output with the expected output character by character.</div>'''),
        dict(h='Lists and matrices as arguments', html='''
<p>A list can be passed into a function just like a number. The function receives the <em>whole list</em>
under the parameter's name:</p>
<pre class="try">def count_above(nums, limit):
    count = 0
    for x in nums:
        if x &gt; limit:
            count += 1
    return count

scores = [55, 80, 91, 67, 73]
print(count_above(scores, 70))
print(count_above(scores, 90))</pre>
<p>A matrix is a list of rows, so it travels the same way. This function builds a <strong>new</strong> matrix and
returns it. Reading and printing matrices are also good jobs for functions, because you do them again and again:</p>
<pre class="try" data-input="2\\n1 2\\n3 4\\n10 20\\n30 40">def read_matrix(n):
    m = []
    for _ in range(n):
        m.append(list(map(int, input().split())))
    return m

def add(a, b):
    n = len(a)
    c = []
    for i in range(n):
        row = []
        for j in range(len(a[i])):
            row.append(a[i][j] + b[i][j])
        c.append(row)
    return c

def show(m):
    for row in m:
        print(*row)

n = int(input())
first = read_matrix(n)
second = read_matrix(n)
show(add(first, second))</pre>
<p><code>len(a)</code> is the number of rows and <code>len(a[0])</code> the number of columns, so the function
does not need the size as an extra argument.</p>
<div class="lc-warn">A list is <em>not copied</em> when it is passed. If the function changes the list itself
(<code>nums[0] = 99</code>, <code>nums.append(...)</code>), the caller sees the change:
<pre class="try">def spoil(nums):
    nums[0] = 99

data = [1, 2, 3]
spoil(data)
print(data)</pre>
That is useful when you want it and a nasty surprise when you don't. The safe habit: build a new list or matrix
inside the function and return it, as <code>add</code> does.</div>'''),
        dict(h='Functions that use functions, and searching with a checker', html='''
<p>Once a function exists, other functions can call it. Small functions stack up into bigger ones:</p>
<pre class="try">def bigger(a, b):
    if a &gt; b:
        return a
    return b

def biggest_of_three(a, b, c):
    return bigger(bigger(a, b), c)

print(biggest_of_three(4, 9, 6))</pre>
<p>A very powerful pattern is <strong>try everything, keep what passes the check</strong>. Write a small function
that answers "is this candidate right?", then loop over all candidates. Here we look for three-digit numbers
<code>n</code> such that <code>n</code> and <code>2n</code> together use six different digits and no zero:</p>
<pre class="try">def digits_ok(a, b):
    text = str(a) + str(b)
    if '0' in text:
        return False
    return len(set(text)) == len(text)      # a set drops repeats

count = 0
for n in range(100, 500):                   # 2n must still have three digits
    if digits_ok(n, 2 * n):
        count += 1
        if count &lt;= 5:
            print(n, 2 * n)
print(count, 'pairs in total')</pre>
<p>The loop is boring on purpose: all the thinking sits in the checker, which you can test on its own
(<code>print(digits_ok(123, 246))</code>). Before writing such a loop, count the candidates. A few thousand or
even a few hundred thousand are no problem; choose the loop so that as much as possible is <em>computed</em>
rather than guessed. Above, we loop only over <code>n</code> and compute <code>2n</code>, instead of looping over
both numbers.</p>
<div class="lc-key">How to attack a function problem: (1) decide what one call should take in and give back,
(2) write the function and try it on the sample by hand, (3) only then write the loop that reads the input
and prints the answers.</div>'''),
    ],
)

PROBLEMS = [
    # ── Level 1 ──────────────────────────────────────────────────────────
    Problem(
        slug='greeting-machine', title='The Greeting Machine', level=1,
        statement='''<p>Write your first function. It takes a name and <strong>returns</strong> a greeting:</p>
<pre>def greet(name):
    ...   # return the text  Hello, NAME!</pre>
<p>Call it once for every name in the input and print what it returns.</p>''',
        input='<p>The first line holds <code>n</code>. Each of the next <code>n</code> lines holds one name (letters only).</p>',
        output='<p><code>n</code> lines: the greeting for each name.</p>',
        constraints='<p>1 ≤ n ≤ 50; a name has 1 to 20 letters.</p>',
        examples=[('3\nMia\nOmar\nJo\n', 'Hello, Mia!\nHello, Omar!\nHello, Jo!\n')],
        hint='<p>Glue the pieces with <code>+</code>: <code>\'Hello, \' + name + \'!\'</code>. The function returns the text; the main loop prints it.</p>',
        solution=r'''
def greet(name):
    return 'Hello, ' + name + '!'

n = int(input())
for _ in range(n):
    print(greet(input()))
''',
        alt=r'''
import sys
names = sys.stdin.read().split()[1:]
for name in names:
    print(f'Hello, {name}!')
''',
        tests=lambda r: [lines(1, 'A'), lines(2, 'Zed', 'zed'), lines(1, 'Abcdefghijklmnopqrst')] + [
            many(r, r.randint(1, 50), lambda: r.choice(NAMES)) for _ in range(6)],
    ),
    Problem(
        slug='double-and-square', title='Double It, Square It', level=1,
        statement='''<p>Write two functions with one parameter each:</p>
<pre>def double(x):
    ...   # return x times 2

def square(x):
    ...   # return x times x</pre>
<p>For every number in the input print its double and its square.</p>''',
        input='<p>The first line holds <code>n</code>. The second line holds <code>n</code> integers.</p>',
        output='<p><code>n</code> lines, each with two numbers: the double and the square.</p>',
        constraints='<p>1 ≤ n ≤ 100; every number is between −1000 and 1000.</p>',
        examples=[('4\n3 -5 0 10\n', '6 9\n-10 25\n0 0\n20 100\n')],
        hint='<p><code>print(double(x), square(x))</code> prints the two returned values with a space between them.</p>',
        solution=r'''
def double(x):
    return x * 2

def square(x):
    return x * x

n = int(input())
for x in map(int, input().split()):
    print(double(x), square(x))
''',
        alt=r'''
input()
for x in input().split():
    x = int(x)
    print(x + x, x ** 2)
''',
        tests=lambda r: [lines(1, 0), lines(2, '1000 -1000'), lines(3, '1 -1 2')] + [
            (lambda n: lines(n, ints(rl(r, n, -1000, 1000))))(r.randint(1, 100)) for _ in range(6)],
    ),
    Problem(
        slug='two-way-thermometer', title='The Two-Way Thermometer', level=1,
        statement='''<p>Write a function that converts a temperature between Celsius and Fahrenheit, in either direction:</p>
<pre>def convert(a, kind):
    ...   # kind 1: a is Celsius, return Fahrenheit
          # kind 2: a is Fahrenheit, return Celsius</pre>
<p>A temperature of <code>C</code> degrees Celsius is <code>F = 9 / 5 × C + 32</code> degrees Fahrenheit.
For kind 2 you have to turn that formula around yourself.</p>
<p>Answer every query by calling your function.</p>''',
        input='<p>The first line holds <code>q</code>. Each of the next <code>q</code> lines holds a real number <code>a</code> (the temperature) and an integer <code>kind</code> (1 or 2).</p>',
        output='<p><code>q</code> lines: each converted temperature, shown with exactly 3 decimal places.</p>',
        constraints='<p>1 ≤ q ≤ 100; −100 ≤ a ≤ 1000, with at most one digit after the decimal point.</p>',
        examples=[('2\n0.0 1\n20 2\n', '32.000\n-6.667\n'),
                  ('3\n100 1\n212 2\n-40 1\n', '212.000\n100.000\n-40.000\n', '<p>Water boils at 100 °C = 212 °F, and −40 is the one temperature that reads the same on both scales.</p>')],
        hint='<p>Turned around, the formula is <code>C = (F − 32) × 5 / 9</code>. Read the line with <code>input().split()</code>, then use <code>float</code> for the temperature and <code>int</code> for the kind. Print with <code>f\'{value:.3f}\'</code>.</p>',
        solution=r'''
def convert(a, kind):
    if kind == 1:
        return 9 / 5 * a + 32
    return (a - 32) * 5 / 9

q = int(input())
for _ in range(q):
    parts = input().split()
    a = float(parts[0])
    kind = int(parts[1])
    print(f'{convert(a, kind):.3f}')
''',
        alt=r'''
from fractions import Fraction
q = int(input())
for _ in range(q):
    a, kind = input().split()
    a = Fraction(a)
    b = a * 9 / 5 + 32 if kind == '1' else (a - 32) * 5 / 9
    thousandths = round(b * 1000)
    sign = '-' if thousandths < 0 else ''
    thousandths = abs(thousandths)
    print(f'{sign}{thousandths // 1000}.{thousandths % 1000:03d}')
''',
        explanation='<p>The function returns the exact value; the rounding to three places happens only when printing. Keeping those two jobs apart is what lets the same function serve both directions.</p>',
        tests=lambda r: [lines(1, '32 2'), lines(2, '-100 1', '-100 2'), lines(2, '1000 1', '1000 2'), lines(3, '37 1', '98.6 2', '0 2')] + [
            many(r, r.randint(1, 100), lambda: f'{r.randint(-1000, 10000) / 10} {r.randint(1, 2)}') for _ in range(4)] + [
            many(r, r.randint(1, 100), lambda: f'{r.randint(-100, 1000)} {r.randint(1, 2)}') for _ in range(3)],
    ),
    Problem(
        slug='bigger-remainder', title='The Bigger Remainder', level=1,
        statement='''<p>Write a function with two parameters that returns the larger of the two remainders you get when
you divide each number by the other:</p>
<pre>def best_mod(a, b):
    ...   # return max(a mod b, b mod a)</pre>
<p>Call it once for every pair in the input.</p>''',
        input='<p>The first line holds <code>n</code>, the number of function calls. Each of the next <code>n</code> lines holds two integers <code>a</code> and <code>b</code>.</p>',
        output='<p><code>n</code> lines: the value returned by each call.</p>',
        constraints='<p>1 ≤ n ≤ 200; 1 ≤ a, b &lt; 2<sup>31</sup>.</p>',
        examples=[('3\n2 5\n18 27\n192 79\n', '2\n18\n79\n', '<p>2 mod 5 = 2 and 5 mod 2 = 1, so the first answer is 2. 18 mod 27 = 18 and 27 mod 18 = 9.</p>')],
        hint='<p>In Python "a mod b" is written <code>a % b</code>. Work out both remainders and return the bigger one.</p>',
        solution=r'''
def best_mod(a, b):
    return max(a % b, b % a)

n = int(input())
for _ in range(n):
    a, b = map(int, input().split())
    print(best_mod(a, b))
''',
        alt=r'''
n = int(input())
for _ in range(n):
    a, b = map(int, input().split())
    if a == b:
        print(0)
    else:
        print(min(a, b))
''',
        explanation='<p>A neat fact hides here: if the numbers differ, the smaller one divided by the bigger one leaves itself as the remainder, and that always beats the other remainder. If they are equal, both remainders are 0.</p>',
        tests=lambda r: [lines(1, '1 1'), lines(2, '2147483647 2147483647', '2147483647 1'), lines(2, '7 7', '1 2')] + [
            many(r, r.randint(1, 200), lambda: f'{r.randint(1, 2 ** 31 - 1)} {r.randint(1, 2 ** 31 - 1)}') for _ in range(3)] + [
            many(r, r.randint(1, 200), lambda: f'{r.randint(1, 12)} {r.randint(1, 12)}') for _ in range(3)],
    ),
    Problem(
        slug='keep-it-in-range', title='Keep It in Range', level=1,
        statement='''<p>A volume knob must never go below <code>lo</code> or above <code>hi</code>. Write a function with
three parameters:</p>
<pre>def clamp(x, lo, hi):
    ...   # x if it is inside the range, otherwise the nearest end of the range</pre>
<p>Use it on every line of the input.</p>''',
        input='<p>The first line holds <code>q</code>. Each of the next <code>q</code> lines holds three integers <code>x</code>, <code>lo</code> and <code>hi</code>.</p>',
        output='<p><code>q</code> lines: the clamped value.</p>',
        constraints='<p>1 ≤ q ≤ 100; −1000 ≤ lo ≤ hi ≤ 1000; −10<sup>6</sup> ≤ x ≤ 10<sup>6</sup>.</p>',
        examples=[('4\n5 0 10\n-3 0 10\n99 0 10\n10 0 10\n', '5\n0\n10\n10\n')],
        hint='<p>Two early returns do it: if <code>x &lt; lo</code> return <code>lo</code>; if <code>x &gt; hi</code> return <code>hi</code>; otherwise return <code>x</code>.</p>',
        solution=r'''
def clamp(x, lo, hi):
    if x < lo:
        return lo
    if x > hi:
        return hi
    return x

q = int(input())
for _ in range(q):
    x, lo, hi = map(int, input().split())
    print(clamp(x, lo, hi))
''',
        alt=r'''
q = int(input())
for _ in range(q):
    x, lo, hi = map(int, input().split())
    print(max(lo, min(x, hi)))
''',
        tests=lambda r: [lines(1, '0 0 0'), lines(3, '5 5 5', '-1000000 -1000 1000', '1000000 -1000 1000')] + [
            many(r, r.randint(1, 100), lambda: (lambda lo, hi: f'{r.randint(lo - 20, hi + 20)} {lo} {hi}')(*sorted(rl(r, 2, -50, 50)))) for _ in range(6)],
    ),
    Problem(
        slug='divides-both', title='Does It Divide?', level=1,
        statement='''<p>Write a function that answers a yes/no question by returning <code>True</code> or <code>False</code>:</p>
<pre>def divides(d, n):
    ...   # True if n can be divided by d with nothing left over</pre>
<p>Each line of the input gives a number <code>n</code> and two possible divisors <code>a</code> and <code>b</code>.
Print <code>both</code> if both divide <code>n</code>, <code>first</code> if only <code>a</code> does,
<code>second</code> if only <code>b</code> does, and <code>neither</code> otherwise.</p>''',
        input='<p>The first line holds <code>q</code>. Each of the next <code>q</code> lines holds <code>n</code>, <code>a</code> and <code>b</code>.</p>',
        output='<p><code>q</code> lines, each one of the four words.</p>',
        constraints='<p>1 ≤ q ≤ 100; 0 ≤ n ≤ 10<sup>9</sup>; 1 ≤ a, b ≤ 1000.</p>',
        examples=[('4\n12 3 4\n12 3 5\n12 5 6\n7 2 3\n', 'both\nfirst\nsecond\nneither\n')],
        hint='<p><code>return n % d == 0</code> is the whole function. In the main program: <code>if divides(a, n) and divides(b, n): ...</code></p>',
        solution=r'''
def divides(d, n):
    return n % d == 0

q = int(input())
for _ in range(q):
    n, a, b = map(int, input().split())
    if divides(a, n) and divides(b, n):
        print('both')
    elif divides(a, n):
        print('first')
    elif divides(b, n):
        print('second')
    else:
        print('neither')
''',
        alt=r'''
q = int(input())
words = ['neither', 'first', 'second', 'both']
for _ in range(q):
    n, a, b = map(int, input().split())
    print(words[(n // a * a == n) + 2 * (n // b * b == n)])
''',
        tests=lambda r: [lines(1, '0 5 7'), lines(2, '1000000000 1000 999', '1 1 1')] + [
            many(r, r.randint(1, 100), lambda: f'{r.randint(0, 60)} {r.randint(1, 6)} {r.randint(1, 6)}') for _ in range(4)] + [
            many(r, r.randint(1, 100), lambda: f'{r.randint(0, 10 ** 9)} {r.randint(1, 1000)} {r.randint(1, 1000)}') for _ in range(3)],
    ),
    Problem(
        slug='skip-counting', title='Skip Counting', level=1,
        statement='''<p>Write a function with a <strong>default value</strong>:</p>
<pre>def total(n, step=1):
    ...   # step + 2*step + 3*step + ...  for all multiples of step up to n</pre>
<p>So <code>total(10)</code> is 1 + 2 + … + 10 = 55 and <code>total(10, 3)</code> is 3 + 6 + 9 = 18.</p>
<p>Some lines of the input give only <code>n</code>; then call the function with one argument. Others give
<code>n</code> and <code>step</code>.</p>''',
        input='<p>The first line holds <code>q</code>. Each of the next <code>q</code> lines holds either one integer <code>n</code>, or two integers <code>n</code> and <code>step</code>.</p>',
        output='<p><code>q</code> lines: the totals.</p>',
        constraints='<p>1 ≤ q ≤ 100; 1 ≤ n ≤ 10 000; 1 ≤ step ≤ 10 000.</p>',
        examples=[('4\n10\n10 3\n7 2\n3 5\n', '55\n18\n12\n0\n', '<p>No multiple of 5 is as small as 3, so the last total is 0.</p>')],
        hint='<p><code>range(step, n + 1, step)</code> walks through exactly the numbers you need. Split the line into a list and check its length to decide how to call the function.</p>',
        solution=r'''
def total(n, step=1):
    s = 0
    for x in range(step, n + 1, step):
        s += x
    return s

q = int(input())
for _ in range(q):
    parts = list(map(int, input().split()))
    if len(parts) == 1:
        print(total(parts[0]))
    else:
        print(total(parts[0], parts[1]))
''',
        alt=r'''
q = int(input())
for _ in range(q):
    parts = list(map(int, input().split()))
    n = parts[0]
    step = parts[1] if len(parts) > 1 else 1
    k = n // step
    print(step * k * (k + 1) // 2)
''',
        tests=lambda r: [lines(1, 1), lines(2, '10000', '10000 1'), lines(3, '1 1', '5 5', '5 6'), lines(2, '10000 10000', '9999 10000')] + [
            many(r, r.randint(1, 100), lambda: str(r.randint(1, 10000)) if r.random() < 0.4 else f'{r.randint(1, 10000)} {r.randint(1, 50)}') for _ in range(5)],
    ),
    Problem(
        slug='sharing-pizza', title='Sharing Pizza', level=1,
        statement='''<p>A function can return <strong>two values at once</strong>. Write</p>
<pre>def share(slices, people):
    ...   # return how many slices each person gets, and how many are left over</pre>
<p>Everybody gets the same whole number of slices, as many as possible. Unpack the two returned values in the
main program and print them.</p>''',
        input='<p>The first line holds <code>q</code>. Each of the next <code>q</code> lines holds <code>slices</code> and <code>people</code>.</p>',
        output='<p><code>q</code> lines, each with two numbers: slices per person and slices left over.</p>',
        constraints='<p>1 ≤ q ≤ 100; 0 ≤ slices ≤ 10<sup>6</sup>; 1 ≤ people ≤ 1000.</p>',
        examples=[('3\n23 4\n8 8\n3 5\n', '5 3\n1 0\n0 3\n')],
        hint='<p><code>return slices // people, slices % people</code>, and in the main program <code>each, left = share(s, p)</code>.</p>',
        solution=r'''
def share(slices, people):
    return slices // people, slices % people

q = int(input())
for _ in range(q):
    s, p = map(int, input().split())
    each, left = share(s, p)
    print(each, left)
''',
        alt=r'''
q = int(input())
for _ in range(q):
    s, p = map(int, input().split())
    print(*divmod(s, p))
''',
        tests=lambda r: [lines(1, '0 1'), lines(2, '1000000 1000', '999999 1000'), lines(2, '0 7', '6 7')] + [
            many(r, r.randint(1, 100), lambda: f'{r.randint(0, 10 ** 6)} {r.randint(1, 1000)}') for _ in range(3)] + [
            many(r, r.randint(1, 100), lambda: f'{r.randint(0, 40)} {r.randint(1, 9)}') for _ in range(3)],
    ),
    Problem(
        slug='inside-the-rectangle', title='Inside the Rectangle?', level=1,
        statement='''<p>A rectangle on squared paper has its bottom-left corner at <code>(x1, y1)</code> and its top-right
corner at <code>(x2, y2)</code>. Write a function with <strong>six</strong> parameters that tells whether a point
lies inside it. Points on the border count as inside.</p>
<pre>def inside(x, y, x1, y1, x2, y2):
    ...   # return True or False</pre>
<p>With so many parameters, the order of the arguments in the call matters a lot.</p>''',
        input='<p>The first line holds <code>x1 y1 x2 y2</code>. The second line holds <code>q</code>. Each of the next <code>q</code> lines holds a point <code>x y</code>.</p>',
        output='<p><code>q</code> lines: <code>yes</code> or <code>no</code>.</p>',
        constraints='<p>1 ≤ q ≤ 100; all coordinates are integers between −1000 and 1000; x1 &lt; x2 and y1 &lt; y2.</p>',
        examples=[('0 0 4 3\n5\n1 1\n4 3\n5 1\n0 2\n2 -1\n', 'yes\nyes\nno\nyes\nno\n')],
        hint='<p>Python lets you chain comparisons: <code>x1 &lt;= x &lt;= x2 and y1 &lt;= y &lt;= y2</code>. That expression is already True or False, so return it directly.</p>',
        solution=r'''
def inside(x, y, x1, y1, x2, y2):
    return x1 <= x <= x2 and y1 <= y <= y2

x1, y1, x2, y2 = map(int, input().split())
q = int(input())
for _ in range(q):
    x, y = map(int, input().split())
    if inside(x, y, x1, y1, x2, y2):
        print('yes')
    else:
        print('no')
''',
        alt=r'''
x1, y1, x2, y2 = map(int, input().split())
for _ in range(int(input())):
    x, y = map(int, input().split())
    out = x < x1 or x > x2 or y < y1 or y > y2
    print('no' if out else 'yes')
''',
        tests=lambda r: [lines('-1000 -1000 1000 1000', 2, '1000 -1000', '0 0'), lines('0 0 1 1', 4, '0 0', '1 1', '2 1', '1 2')] + [
            (lambda a, b, q: lines(f'{a[0]} {b[0]} {a[1]} {b[1]}', q, *[f'{r.randint(a[0] - 3, a[1] + 3)} {r.randint(b[0] - 3, b[1] + 3)}' for _ in range(q)]))(
                sorted(r.sample(range(-20, 21), 2)), sorted(r.sample(range(-20, 21), 2)), r.randint(1, 100)) for _ in range(7)],
    ),
    Problem(
        slug='three-shapes', title='Three Shapes', level=1,
        statement='''<p>Write one small function per shape. Each returns the area:</p>
<pre>def square_area(side): ...
def rectangle_area(width, height): ...
def triangle_area(base, height): ...      # half of base times height</pre>
<p>Each line of the input names a shape and gives its measurements. Print the area of each shape with one
decimal place, and at the end the total area of all of them.</p>''',
        input='''<p>The first line holds <code>n</code>. Each of the next <code>n</code> lines is one of:</p>
<ul><li><code>square s</code></li><li><code>rectangle w h</code></li><li><code>triangle b h</code></li></ul>''',
        output='<p><code>n</code> lines with the areas, then one line with the total. Every number has exactly one decimal place.</p>',
        constraints='<p>1 ≤ n ≤ 100; every measurement is an integer from 1 to 1000.</p>',
        examples=[('3\nsquare 4\nrectangle 3 5\ntriangle 3 5\n', '16.0\n15.0\n7.5\n38.5\n')],
        hint='<p>Split the line: <code>parts[0]</code> is the shape name and the rest are numbers. Choose the function with <code>if</code>/<code>elif</code>, and print with <code>f\'{area:.1f}\'</code>.</p>',
        solution=r'''
def square_area(side):
    return side * side

def rectangle_area(width, height):
    return width * height

def triangle_area(base, height):
    return base * height / 2

n = int(input())
total = 0
for _ in range(n):
    parts = input().split()
    if parts[0] == 'square':
        area = square_area(int(parts[1]))
    elif parts[0] == 'rectangle':
        area = rectangle_area(int(parts[1]), int(parts[2]))
    else:
        area = triangle_area(int(parts[1]), int(parts[2]))
    total += area
    print(f'{area:.1f}')
print(f'{total:.1f}')
''',
        alt=r'''
n = int(input())
doubled = []
for _ in range(n):
    p = input().split()
    v = list(map(int, p[1:]))
    doubled.append(2 * v[0] * v[0] if p[0] == 'square' else 2 * v[0] * v[1] if p[0] == 'rectangle' else v[0] * v[1])
for d in doubled + [sum(doubled)]:
    print(f'{d // 2}.{5 if d % 2 else 0}')
''',
        tests=lambda r: [lines(1, 'square 1'), lines(1, 'triangle 1 1'), lines(3, 'square 1000', 'rectangle 1000 1000', 'triangle 999 999')] + [
            many(r, r.randint(1, 100), lambda: r.choice([f'square {r.randint(1, 1000)}', f'rectangle {r.randint(1, 1000)} {r.randint(1, 1000)}',
                                                          f'triangle {r.randint(1, 1000)} {r.randint(1, 1000)}'])) for _ in range(6)],
    ),
    Problem(
        slug='sale-price', title='Sale Price', level=1,
        statement='''<p>A shop usually takes 10 percent off, but some items have their own discount. Write a function
whose second parameter has a default value:</p>
<pre>def sale_price(price, percent=10):
    ...   # the price in cents after taking percent % off</pre>
<p>Prices are whole cents. The discount is rounded <em>down</em> to a whole cent before it is subtracted.</p>''',
        input='<p>The first line holds <code>q</code>. Each of the next <code>q</code> lines holds a price, or a price and a percentage.</p>',
        output='<p><code>q</code> lines: the sale prices.</p>',
        constraints='<p>1 ≤ q ≤ 100; 1 ≤ price ≤ 10<sup>6</sup>; 0 ≤ percent ≤ 100.</p>',
        examples=[('4\n200\n200 25\n999\n50 100\n', '180\n150\n900\n0\n', '<p>10 percent of 999 is 99.9, rounded down to 99, so the price is 900.</p>')],
        hint='<p>The discount is <code>price * percent // 100</code>. Call <code>sale_price(p)</code> when the line has one number and <code>sale_price(p, d)</code> when it has two.</p>',
        solution=r'''
def sale_price(price, percent=10):
    return price - price * percent // 100

q = int(input())
for _ in range(q):
    parts = list(map(int, input().split()))
    if len(parts) == 1:
        print(sale_price(parts[0]))
    else:
        print(sale_price(parts[0], parts[1]))
''',
        alt=r'''
import sys
rows = sys.stdin.read().splitlines()[1:]
for row in rows:
    v = [int(t) for t in row.split()] + [10]
    off = 0
    while (off + 1) * 100 <= v[0] * v[1]:
        off += 1
    print(v[0] - off)
''',
        tests=lambda r: [lines(1, 1), lines(3, '1 100', '1 99', '1000000 0'), lines(2, '9', '10')] + [
            many(r, r.randint(1, 100), lambda: str(r.randint(1, 3000)) if r.random() < 0.5 else f'{r.randint(1, 3000)} {r.randint(0, 100)}') for _ in range(6)],
    ),
    Problem(
        slug='box-maker', title='The Box Maker', level=1,
        statement='''<p>A box is <code>a</code> long, <code>b</code> wide and <code>c</code> high. Write two functions with three
parameters each:</p>
<pre>def volume(a, b, c):
    ...   # how much fits inside

def surface(a, b, c):
    ...   # the area of cardboard for all six sides</pre>
<p>For every box print its volume and its surface area. Then print the number (starting from 1) of the box with
the largest volume; if several share the largest volume, print the first of them.</p>''',
        input='<p>The first line holds <code>n</code>. Each of the next <code>n</code> lines holds <code>a b c</code>.</p>',
        output='<p><code>n</code> lines with volume and surface, then one line with the number of the biggest box.</p>',
        constraints='<p>1 ≤ n ≤ 100; 1 ≤ a, b, c ≤ 1000.</p>',
        examples=[('3\n1 2 3\n2 2 2\n4 1 2\n', '6 22\n8 24\n8 28\n2\n')],
        hint='<p>A box has three pairs of equal sides: <code>2 * (a*b + b*c + a*c)</code>. Remember the best volume so far and its box number; replace them only when a volume is strictly larger.</p>',
        solution=r'''
def volume(a, b, c):
    return a * b * c

def surface(a, b, c):
    return 2 * (a * b + b * c + a * c)

n = int(input())
best, best_at = 0, 0
for i in range(1, n + 1):
    a, b, c = map(int, input().split())
    v = volume(a, b, c)
    print(v, surface(a, b, c))
    if v > best:
        best, best_at = v, i
print(best_at)
''',
        alt=r'''
n = int(input())
boxes = [list(map(int, input().split())) for _ in range(n)]
vols = [a * b * c for a, b, c in boxes]
for (a, b, c), v in zip(boxes, vols):
    print(v, a * b + a * b + b * c + b * c + c * a + c * a)
print(vols.index(max(vols)) + 1)
''',
        tests=lambda r: [lines(1, '1 1 1'), lines(2, '1000 1000 1000', '1000 1000 1000'), lines(3, '1 1 2', '1 2 1', '2 1 1')] + [
            many(r, r.randint(1, 100), lambda: ints(rl(r, 3, 1, 1000))) for _ in range(3)] + [
            many(r, r.randint(1, 100), lambda: ints(rl(r, 3, 1, 4))) for _ in range(3)],
    ),
    Problem(
        slug='stacking-cans', title='Stacking Cans', level=1,
        statement='''<p>Cans are stacked in a triangle: 1 on top, 2 below, then 3, and so on. Write</p>
<pre>def cans(rows):
    ...   # how many cans a triangle with that many rows needs</pre>
<p>and a second function that works the other way round <em>by calling the first one</em>:</p>
<pre>def rows_possible(n):
    ...   # the tallest triangle you can build with n cans</pre>
<p>Each line of the input asks one of the two questions.</p>''',
        input='<p>The first line holds <code>q</code>. Each of the next <code>q</code> lines is <code>cans r</code> (how many cans for <code>r</code> rows?) or <code>rows n</code> (how many rows with <code>n</code> cans?).</p>',
        output='<p><code>q</code> lines: the answers.</p>',
        constraints='<p>1 ≤ q ≤ 100; 0 ≤ r ≤ 1000; 0 ≤ n ≤ 500 000.</p>',
        examples=[('4\ncans 4\nrows 10\nrows 14\nrows 0\n', '10\n4\n4\n0\n', '<p>4 rows need 1 + 2 + 3 + 4 = 10 cans. With 14 cans a fifth row (15 cans in total) is not possible.</p>')],
        hint='<p>In <code>rows_possible</code>, start with <code>r = 0</code> and keep adding 1 while <code>cans(r + 1) &lt;= n</code>.</p>',
        solution=r'''
def cans(rows):
    total = 0
    for k in range(1, rows + 1):
        total += k
    return total

def rows_possible(n):
    r = 0
    while cans(r + 1) <= n:
        r += 1
    return r

q = int(input())
for _ in range(q):
    word, value = input().split()
    if word == 'cans':
        print(cans(int(value)))
    else:
        print(rows_possible(int(value)))
''',
        alt=r'''
from math import isqrt
q = int(input())
for _ in range(q):
    word, v = input().split()
    v = int(v)
    print(v * (v + 1) // 2 if word == 'cans' else (isqrt(8 * v + 1) - 1) // 2)
''',
        tests=lambda r: [lines(2, 'cans 0', 'rows 0'), lines(3, 'cans 1000', 'rows 500000', 'rows 500500'), lines(4, 'rows 1', 'rows 2', 'rows 3', 'rows 5')] + [
            many(r, r.randint(1, 30), lambda: f'cans {r.randint(0, 1000)}' if r.random() < 0.5 else f'rows {r.randint(0, 20000)}') for _ in range(4)] + [
            many(r, 20, lambda: f'rows {(lambda k: k * (k + 1) // 2 + r.choice([-1, 0, 1]))(r.randint(1, 200))}') for _ in range(2)],
    ),
    Problem(
        slug='seconds-apart', title='Seconds Apart', level=1,
        statement='''<p>Two moments of the same day are given as hours, minutes and seconds. Write a helper</p>
<pre>def seconds(h, m, s):
    ...   # seconds since midnight</pre>
<p>and use it twice per line to find how many seconds lie between the two moments. They may come in either order.</p>''',
        input='<p>The first line holds <code>q</code>. Each of the next <code>q</code> lines holds six integers: <code>h1 m1 s1 h2 m2 s2</code>.</p>',
        output='<p><code>q</code> lines: the number of seconds between the two moments (never negative).</p>',
        constraints='<p>1 ≤ q ≤ 100; 0 ≤ h ≤ 23; 0 ≤ m, s ≤ 59.</p>',
        examples=[('3\n0 0 0 0 1 5\n12 30 0 11 0 0\n7 7 7 7 7 7\n', '65\n5400\n0\n')],
        hint='<p>One hour is 3600 seconds. Compute both moments, subtract, and use <code>abs(...)</code> so the order does not matter.</p>',
        solution=r'''
def seconds(h, m, s):
    return h * 3600 + m * 60 + s

q = int(input())
for _ in range(q):
    h1, m1, s1, h2, m2, s2 = map(int, input().split())
    print(abs(seconds(h1, m1, s1) - seconds(h2, m2, s2)))
''',
        alt=r'''
q = int(input())
for _ in range(q):
    v = list(map(int, input().split()))
    a = (v[0] * 60 + v[1]) * 60 + v[2]
    b = (v[3] * 60 + v[4]) * 60 + v[5]
    print(max(a, b) - min(a, b))
''',
        tests=lambda r: [lines(1, '0 0 0 23 59 59'), lines(2, '23 59 59 0 0 0', '0 0 1 0 0 0'), lines(1, '1 0 0 0 59 59')] + [
            many(r, r.randint(1, 100), lambda: ints([r.randint(0, 23), r.randint(0, 59), r.randint(0, 59), r.randint(0, 23), r.randint(0, 59), r.randint(0, 59)])) for _ in range(6)],
    ),
    Problem(
        slug='power-by-hand', title='Powers by Hand', level=1,
        statement='''<p>Pretend Python has no <code>**</code>. Write a function that multiplies in a loop:</p>
<pre>def power(base, exp):
    ...   # base multiplied by itself exp times; power(x, 0) is 1</pre>
<p>Answer every line of the input with it.</p>''',
        input='<p>The first line holds <code>q</code>. Each of the next <code>q</code> lines holds <code>base</code> and <code>exp</code>.</p>',
        output='<p><code>q</code> lines: <code>base</code> to the power <code>exp</code>.</p>',
        constraints='<p>1 ≤ q ≤ 100; −20 ≤ base ≤ 20; 0 ≤ exp ≤ 30.</p>',
        examples=[('4\n2 10\n-3 3\n7 0\n0 5\n', '1024\n-27\n1\n0\n')],
        hint='<p>Start with <code>result = 1</code> and multiply it by <code>base</code> inside <code>for _ in range(exp)</code>. Starting at 1 makes <code>exp = 0</code> work without a special case.</p>',
        solution=r'''
def power(base, exp):
    result = 1
    for _ in range(exp):
        result *= base
    return result

q = int(input())
for _ in range(q):
    base, exp = map(int, input().split())
    print(power(base, exp))
''',
        alt=r'''
q = int(input())
for _ in range(q):
    base, exp = map(int, input().split())
    print(base ** exp)
''',
        tests=lambda r: [lines(1, '0 0'), lines(4, '20 30', '-20 30', '-20 29', '1 30'), lines(2, '-1 30', '-1 29')] + [
            many(r, r.randint(1, 100), lambda: f'{r.randint(-20, 20)} {r.randint(0, 30)}') for _ in range(6)],
    ),
    # ── Level 2 ──────────────────────────────────────────────────────────
    Problem(
        slug='matrix-sum-function', title='Passing a Matrix to a Function', level=2,
        statement='''<p>Read two <code>n × n</code> matrices and print their sum: each cell of the answer is the sum of the
two cells in the same position.</p>
<p>Do the adding in a function that receives <strong>both whole matrices</strong> as arguments and returns a
<strong>new</strong> matrix:</p>
<pre>def add(a, b):
    ...   # build and return the matrix a + b</pre>
<p>Think about it first: how does a matrix get into a function? (Exactly like a number: by its name.)</p>''',
        input='<p>The first line holds <code>n</code>. The next <code>n</code> lines hold the first matrix, <code>n</code> integers per line. The <code>n</code> lines after that hold the second matrix.</p>',
        output='<p><code>n</code> lines: the sum matrix, numbers separated by single spaces.</p>',
        constraints='<p>1 ≤ n ≤ 20; every number is between −1000 and 1000.</p>',
        examples=[('2\n1 2\n3 4\n5 6\n7 8\n', '6 8\n10 12\n')],
        hint='<p>Inside <code>add</code>, make an empty list <code>c</code>. For each row number <code>i</code> build a new row from <code>a[i][j] + b[i][j]</code> and append it. A second small function that reads <code>n</code> lines and returns a matrix saves you from writing the reading code twice.</p>',
        solution=r'''
def read_matrix(n):
    m = []
    for _ in range(n):
        m.append(list(map(int, input().split())))
    return m

def add(a, b):
    c = []
    for i in range(len(a)):
        row = []
        for j in range(len(a[i])):
            row.append(a[i][j] + b[i][j])
        c.append(row)
    return c

n = int(input())
a = read_matrix(n)
b = read_matrix(n)
for row in add(a, b):
    print(*row)
''',
        alt=r'''
import sys
d = list(map(int, sys.stdin.read().split()))
n = d[0]
a, b = d[1:1 + n * n], d[1 + n * n:1 + 2 * n * n]
for i in range(n):
    print(' '.join(str(a[i * n + j] + b[i * n + j]) for j in range(n)))
''',
        explanation='<p><code>add</code> never touches <code>a</code> or <code>b</code>; it builds a third matrix and returns it. The names <code>a</code> and <code>b</code> inside the function are just the parameters: the caller may pass matrices with any names.</p>',
        tests=lambda r: [lines(1, 5, -5), lines(1, 1000, 1000), lines(2, '0 0', '0 0', '0 0', '0 0')] + [
            (lambda n: lines(n, *grid(r, n, n, -1000, 1000), *grid(r, n, n, -1000, 1000)))(n) for n in (2, 3, 5, 9, 14, 20)],
    ),
    Problem(
        slug='how-many-between', title='How Many Lie Between?', level=2,
        statement='''<p>Write a function that receives a <strong>list</strong> and two numbers:</p>
<pre>def count_between(nums, lo, hi):
    ...   # how many values x in nums have lo &lt;= x &lt;= hi</pre>
<p>The list is read once. Then the function is called for every query, each time with the same list.</p>''',
        input='<p>The first line holds <code>n</code>; the second line holds the <code>n</code> integers of the list. The third line holds <code>q</code>. Each of the next <code>q</code> lines holds <code>lo</code> and <code>hi</code>.</p>',
        output='<p><code>q</code> lines: the count for each query.</p>',
        constraints='<p>1 ≤ n ≤ 200; 1 ≤ q ≤ 50; all numbers are between −1000 and 1000. A query may have lo &gt; hi; then the answer is 0.</p>',
        examples=[('6\n5 1 9 3 5 12\n4\n1 5\n6 20\n5 5\n9 3\n', '4\n2\n2\n0\n')],
        hint='<p>Loop over <code>nums</code> inside the function, count, and return the count. Passing the list costs nothing: it is not copied.</p>',
        solution=r'''
def count_between(nums, lo, hi):
    count = 0
    for x in nums:
        if lo <= x <= hi:
            count += 1
    return count

n = int(input())
nums = list(map(int, input().split()))
q = int(input())
for _ in range(q):
    lo, hi = map(int, input().split())
    print(count_between(nums, lo, hi))
''',
        alt=r'''
from bisect import bisect_left, bisect_right
input()
nums = sorted(map(int, input().split()))
for _ in range(int(input())):
    lo, hi = map(int, input().split())
    print(max(0, bisect_right(nums, hi) - bisect_left(nums, lo)))
''',
        tests=lambda r: [lines(1, 0, 3, '0 0', '1 1', '-1000 1000'), lines(3, '7 7 7', 3, '7 7', '8 6', '6 8')] + [
            (lambda n, q, s: lines(n, ints(rl(r, n, -s, s)), q, *[ints(rl(r, 2, -s - 2, s + 2)) for _ in range(q)]))(r.randint(1, 200), r.randint(1, 50), s) for s in (5, 5, 30, 30, 998, 998)],
    ),
    Problem(
        slug='grid-help-desk', title='The Grid Help Desk', level=2,
        statement='''<p>A grid of numbers is read once. After that come questions of three kinds. Write one function for
each kind; every function receives the grid as its first argument:</p>
<pre>def row_total(g, i): ...     # sum of row i
def col_total(g, j): ...     # sum of column j
def count_of(g, x): ...      # how many cells hold the value x</pre>
<p>Rows and columns are numbered from 1 in the input.</p>''',
        input='''<p>The first line holds <code>n</code> and <code>m</code>. The next <code>n</code> lines hold the grid, <code>m</code> integers per line. Then comes <code>q</code>, followed by <code>q</code> questions:</p>
<ul><li><code>R i</code>: the total of row <code>i</code></li><li><code>C j</code>: the total of column <code>j</code></li><li><code>N x</code>: the number of cells equal to <code>x</code></li></ul>''',
        output='<p><code>q</code> lines: the answers.</p>',
        constraints='<p>1 ≤ n, m ≤ 20; 1 ≤ q ≤ 50; grid values and <code>x</code> are between −100 and 100.</p>',
        examples=[('2 3\n1 2 3\n4 2 6\n4\nR 2\nC 3\nN 2\nN 7\n', '12\n9\n2\n0\n')],
        hint='<p>The input counts from 1 and Python lists count from 0, so call <code>row_total(g, i - 1)</code>. For a column, loop over the rows and add <code>row[j]</code>.</p>',
        solution=r'''
def row_total(g, i):
    return sum(g[i])

def col_total(g, j):
    total = 0
    for row in g:
        total += row[j]
    return total

def count_of(g, x):
    count = 0
    for row in g:
        for v in row:
            if v == x:
                count += 1
    return count

n, m = map(int, input().split())
g = [list(map(int, input().split())) for _ in range(n)]
q = int(input())
for _ in range(q):
    kind, value = input().split()
    value = int(value)
    if kind == 'R':
        print(row_total(g, value - 1))
    elif kind == 'C':
        print(col_total(g, value - 1))
    else:
        print(count_of(g, value))
''',
        alt=r'''
n, m = map(int, input().split())
g = [list(map(int, input().split())) for _ in range(n)]
flat = [v for row in g for v in row]
cols = list(zip(*g))
for _ in range(int(input())):
    k, v = input().split()
    v = int(v)
    print(sum(g[v - 1]) if k == 'R' else sum(cols[v - 1]) if k == 'C' else flat.count(v))
''',
        tests=lambda r: [lines('1 1', 5, 3, 'R 1', 'C 1', 'N 5'), lines('1 3', '1 1 -1', 3, 'N 1', 'N -1', 'C 3')] + [
            (lambda n, m, q, s: lines(f'{n} {m}', *grid(r, n, m, -s, s), q, *[r.choice([f'R {r.randint(1, n)}', f'C {r.randint(1, m)}', f'N {r.randint(-s, s)}']) for _ in range(q)]))(
                r.randint(1, 20), r.randint(1, 20), r.randint(1, 50), s) for s in (2, 2, 5, 100, 100, 100)],
    ),
    Problem(
        slug='square-numbers-between', title='Square Numbers Between', level=2,
        statement='''<p>1, 4, 9, 16, … are the square numbers. Write a function that returns <code>True</code> or <code>False</code>:</p>
<pre>def is_square(n):
    ...   # is n the square of a whole number?</pre>
<p>For each range in the input, count the square numbers from <code>a</code> to <code>b</code> (both ends included)
by testing every number with your function.</p>''',
        input='<p>The first line holds <code>q</code>. Each of the next <code>q</code> lines holds <code>a</code> and <code>b</code>.</p>',
        output='<p><code>q</code> lines: how many square numbers each range contains.</p>',
        constraints='<p>1 ≤ q ≤ 10; 0 ≤ a ≤ b ≤ 10<sup>6</sup>; b − a ≤ 2000.</p>',
        examples=[('3\n1 10\n17 24\n0 0\n', '3\n0\n1\n', '<p>1, 4 and 9 lie between 1 and 10. Zero is a square too: 0 × 0.</p>')],
        hint='<p>Let <code>r = int(n ** 0.5)</code> and then check whole numbers only: is <code>r * r == n</code>? To be safe against tiny rounding errors, also check <code>(r + 1) * (r + 1) == n</code>.</p>',
        solution=r'''
def is_square(n):
    r = int(n ** 0.5)
    return r * r == n or (r + 1) * (r + 1) == n

q = int(input())
for _ in range(q):
    a, b = map(int, input().split())
    count = 0
    for n in range(a, b + 1):
        if is_square(n):
            count += 1
    print(count)
''',
        alt=r'''
from math import isqrt
for _ in range(int(input())):
    a, b = map(int, input().split())
    print(isqrt(b) - (isqrt(a - 1) if a > 0 else -1))
''',
        tests=lambda r: [lines(1, '0 0'), lines(3, '0 1', '2 3', '999000 1000000'), lines(2, '1000000 1000000', '999999 999999')] + [
            many(r, r.randint(1, 10), lambda: (lambda a: f'{a} {min(10 ** 6, a + r.randint(0, 2000))}')(r.randint(0, 10 ** 6))) for _ in range(3)] + [
            many(r, r.randint(1, 10), lambda: (lambda k, d1, d2: f'{max(0, k * k - d1)} {k * k + d2}')(r.randint(0, 999), r.randint(0, 2), r.randint(0, 2))) for _ in range(3)],
    ),
    Problem(
        slug='walk-the-path', title='Walk the Path', level=2,
        statement='''<p>A walker visits <code>n</code> points on a map in the given order, going in a straight line from each
point to the next. Write a function with four parameters:</p>
<pre>def distance(x1, y1, x2, y2):
    ...   # straight-line distance between (x1, y1) and (x2, y2)</pre>
<p>and use it to find the total length of the walk.</p>''',
        input='<p>The first line holds <code>n</code>. Each of the next <code>n</code> lines holds the integer coordinates <code>x y</code> of one point.</p>',
        output='<p>One line: the length of the walk with exactly 2 decimal places.</p>',
        constraints='<p>1 ≤ n ≤ 100; coordinates are between −1000 and 1000.</p>',
        examples=[('3\n0 0\n3 4\n3 10\n', '11.00\n', '<p>From (0, 0) to (3, 4) is 5, then 6 more straight up.</p>'), ('1\n7 7\n', '0.00\n')],
        hint='<p>Pythagoras: the distance is the square root of <code>(x2 − x1)² + (y2 − y1)²</code>, and a square root is <code>** 0.5</code>. Keep the previous point in two variables while you loop.</p>',
        solution=r'''
def distance(x1, y1, x2, y2):
    return ((x2 - x1) ** 2 + (y2 - y1) ** 2) ** 0.5

n = int(input())
px, py = map(int, input().split())
total = 0
for _ in range(n - 1):
    x, y = map(int, input().split())
    total += distance(px, py, x, y)
    px, py = x, y
print(f'{total:.2f}')
''',
        tests=lambda r: [lines(1, '0 0'), lines(2, '-1000 -1000', '1000 1000'), lines(4, '0 0', '0 5', '5 5', '0 0'), lines(3, '1 1', '1 1', '1 1')] + [
            (lambda n, s: lines(n, *[ints(rl(r, 2, -s, s)) for _ in range(n)]))(r.randint(2, 100), s) for s in (3, 10, 100, 1000, 1000)],
    ),
    Problem(
        slug='hide-the-secret', title='Hide the Secret', level=2,
        statement='''<p>Shops print only the end of a card number: <code>************3456</code>. Write a function with a
default value:</p>
<pre>def mask(text, show=4):
    ...   # replace every character by * except the last `show` characters</pre>
<p>If <code>show</code> is as large as the text or larger, nothing is hidden.</p>''',
        input='<p>The first line holds <code>q</code>. Each of the next <code>q</code> lines holds a text without spaces, or a text followed by a space and the number <code>show</code>.</p>',
        output='<p><code>q</code> lines: the masked texts.</p>',
        constraints='<p>1 ≤ q ≤ 100; a text has 1 to 30 letters and digits; 0 ≤ show ≤ 40.</p>',
        examples=[('4\n1234567890123456\nsecret 2\nabc\nhello 0\n', '************3456\n****et\nabc\n*****\n')],
        hint='<p>The number of stars is <code>len(text) - show</code>, but never less than 0. Careful with <code>show = 0</code>: the slice <code>text[-0:]</code> is the whole text, so cut with <code>text[len(text) - show:]</code> instead.</p>',
        solution=r'''
def mask(text, show=4):
    hidden = max(0, len(text) - show)
    return '*' * hidden + text[hidden:]

q = int(input())
for _ in range(q):
    parts = input().split()
    if len(parts) == 1:
        print(mask(parts[0]))
    else:
        print(mask(parts[0], int(parts[1])))
''',
        alt=r'''
q = int(input())
for _ in range(q):
    parts = input().split() + ['4']
    text, show = parts[0], int(parts[1])
    out = ''
    for i, ch in enumerate(text):
        out += ch if i >= len(text) - show else '*'
    print(out)
''',
        tests=lambda r: [lines(1, 'a'), lines(4, 'abcd', 'abcde', 'abc 3', 'abc 40'), lines(2, 'x 0', 'xy 1')] + [
            many(r, r.randint(1, 100), lambda: (lambda t: t if r.random() < 0.4 else f'{t} {r.randint(0, len(t) + 3)}')(
                ''.join(r.choice('abcxyz0123456789') for _ in range(r.randint(1, 30))))) for _ in range(6)],
    ),
    Problem(
        slug='what-time-then', title='What Time Will It Be?', level=2,
        statement='''<p>A clock shows <code>hh:mm</code> (24-hour clock). What does it show <code>d</code> minutes later? If
<code>d</code> is negative, it means earlier. The clock wraps around at midnight.</p>
<p>Write two functions that undo each other and let them do the work:</p>
<pre>def to_minutes(clock):
    ...   # '07:30' -&gt; 450

def to_clock(minutes):
    ...   # 450 -&gt; '07:30'</pre>''',
        input='<p>The first line holds <code>q</code>. Each of the next <code>q</code> lines holds a time <code>hh:mm</code> and an integer <code>d</code>.</p>',
        output='<p><code>q</code> lines: the new times, always as two digits, a colon, two digits.</p>',
        constraints='<p>1 ≤ q ≤ 100; −100 000 ≤ d ≤ 100 000.</p>',
        examples=[('4\n07:30 45\n23:50 20\n00:05 -10\n12:00 1440\n', '08:15\n00:10\n23:55\n12:00\n')],
        hint='<p>A day has 1440 minutes. Add, then take <code>% 1440</code>: in Python the result of <code>%</code> is never negative, so going backwards past midnight works too. <code>f\'{h:02d}:{m:02d}\'</code> prints the leading zeros.</p>',
        solution=r'''
def to_minutes(clock):
    h, m = clock.split(':')
    return int(h) * 60 + int(m)

def to_clock(minutes):
    return f'{minutes // 60:02d}:{minutes % 60:02d}'

q = int(input())
for _ in range(q):
    clock, d = input().split()
    print(to_clock((to_minutes(clock) + int(d)) % 1440))
''',
        alt=r'''
q = int(input())
for _ in range(q):
    clock, d = input().split()
    h, m, d = int(clock[:2]), int(clock[3:]), int(d)
    step = 1 if d > 0 else -1
    for _ in range(abs(d) % 1440):
        m += step
        if m == 60:
            m, h = 0, (h + 1) % 24
        elif m == -1:
            m, h = 59, (h - 1) % 24
    print(str(h).zfill(2) + ':' + str(m).zfill(2))
''',
        tests=lambda r: [lines(1, '00:00 0'), lines(4, '00:00 -1', '23:59 1', '00:00 -100000', '23:59 100000'), lines(2, '09:09 51', '10:00 -1')] + [
            many(r, r.randint(1, 100), lambda: f'{r.randint(0, 23):02d}:{r.randint(0, 59):02d} {r.randint(-3000, 3000)}') for _ in range(4)] + [
            many(r, r.randint(1, 100), lambda: f'{r.randint(0, 23):02d}:{r.randint(0, 59):02d} {r.randint(-100000, 100000)}') for _ in range(2)],
    ),
    Problem(
        slug='pocket-calculator', title='The Pocket Calculator', level=2,
        statement='''<p>Write a function that receives two numbers and an operation sign and returns the result:</p>
<pre>def calculate(a, op, b):
    ...   # op is one of  +  -  *  /  %</pre>
<p><code>/</code> means whole-number division (drop the remainder) and <code>%</code> is the remainder. Dividing by
zero is impossible: for <code>/</code> or <code>%</code> with <code>b = 0</code> the function returns the text
<code>error</code>.</p>''',
        input='<p>The first line holds <code>q</code>. Each of the next <code>q</code> lines holds <code>a</code>, the sign, and <code>b</code>, separated by spaces.</p>',
        output='<p><code>q</code> lines: each result, or <code>error</code>.</p>',
        constraints='<p>1 ≤ q ≤ 100; 0 ≤ a, b ≤ 10<sup>6</sup>.</p>',
        examples=[('5\n7 + 5\n7 - 9\n6 * 7\n17 / 5\n17 % 0\n', '12\n-2\n42\n3\nerror\n')],
        hint='<p>One <code>if</code> per sign, each with its own <code>return</code>. Check for <code>b == 0</code> before dividing. Whole-number division in Python is <code>//</code>.</p>',
        solution=r'''
def calculate(a, op, b):
    if op == '+':
        return a + b
    if op == '-':
        return a - b
    if op == '*':
        return a * b
    if b == 0:
        return 'error'
    if op == '/':
        return a // b
    return a % b

q = int(input())
for _ in range(q):
    a, op, b = input().split()
    print(calculate(int(a), op, int(b)))
''',
        alt=r'''
q = int(input())
for _ in range(q):
    a, op, b = input().split()
    a, b = int(a), int(b)
    if op in '/%' and b == 0:
        print('error')
    else:
        print({'+': a + b, '-': a - b, '*': a * b}.get(op, divmod(a, b)[op == '%'] if b else 0))
''',
        tests=lambda r: [lines(2, '0 / 0', '0 % 0'), lines(5, '0 + 0', '0 - 1000000', '1000000 * 1000000', '1000000 / 1', '5 % 7')] + [
            many(r, r.randint(1, 100), lambda: f'{r.randint(0, 30)} {r.choice("+-*/%")} {r.randint(0, 6)}') for _ in range(4)] + [
            many(r, r.randint(1, 100), lambda: f'{r.randint(0, 10 ** 6)} {r.choice("+-*/%")} {r.randint(0, 10 ** 6)}') for _ in range(3)],
    ),
    Problem(
        slug='climbing-digits', title='Climbing Digits', level=2,
        statement='''<p>A number has <em>climbing digits</em> if every digit is larger than the digit before it, reading
from left to right: 5, 29, 137 and 2468 climb; 11, 132 and 90 do not. Write</p>
<pre>def climbs(n):
    ...   # True or False</pre>
<p>and count the climbing numbers from <code>a</code> to <code>b</code>.</p>''',
        input='<p>One line with <code>a</code> and <code>b</code>.</p>',
        output='<p>One line: how many numbers <code>n</code> with <code>a ≤ n ≤ b</code> have climbing digits.</p>',
        constraints='<p>1 ≤ a ≤ b ≤ 100 000.</p>',
        examples=[('1 20\n', '17\n', '<p>All of 1 to 9, and then 12 to 19: 10, 11 and 20 do not climb.</p>'), ('120 130\n', '7\n')],
        hint='<p>Turn the number into text with <code>str(n)</code> and compare each character with the next one. Return <code>False</code> as soon as a pair fails; return <code>True</code> after the loop.</p>',
        solution=r'''
def climbs(n):
    s = str(n)
    for i in range(len(s) - 1):
        if s[i] >= s[i + 1]:
            return False
    return True

a, b = map(int, input().split())
count = 0
for n in range(a, b + 1):
    if climbs(n):
        count += 1
print(count)
''',
        alt=r'''
from itertools import combinations
a, b = map(int, input().split())
count = 0
for size in range(1, 7):
    for c in combinations('0123456789', size):
        if c[0] != '0' and a <= int(''.join(c)) <= b:
            count += 1
print(count)
''',
        tests=lambda r: ['1 1', '1 100000', '10 11', '99 123', '12345 12345', '90000 100000', '1 9'] + [
            ints(sorted(rl(r, 2, 1, 100000))) for _ in range(5)],
    ),
    Problem(
        slug='machines-in-a-row', title='Machines in a Row', level=2,
        statement='''<p>Three number machines stand in a factory:</p>
<pre>def f(x): return 2 * x + 3
def g(x): return x * x - 1
def h(x): return -x</pre>
<p>A number is sent through several machines, one after the other. The word <code>fgh</code> means: first
<code>f</code>, then <code>g</code> on the result, then <code>h</code> on that result. Print what comes out at the end.</p>''',
        input='<p>The first line holds <code>q</code>. Each of the next <code>q</code> lines holds an integer <code>x</code> and a word made of the letters <code>f</code>, <code>g</code>, <code>h</code>.</p>',
        output='<p><code>q</code> lines: the final numbers.</p>',
        constraints='<p>1 ≤ q ≤ 100; −5 ≤ x ≤ 5; the word has 1 to 5 letters.</p>',
        examples=[('3\n1 f\n1 fg\n2 hgf\n', '5\n24\n9\n', '<p>f(1) = 5, then g(5) = 24. For the last line: h(2) = −2, g(−2) = 3, f(3) = 9.</p>')],
        hint='<p>Loop over the letters of the word and keep updating <code>x</code>: <code>if letter == \'f\': x = f(x)</code>, and so on. Each call\'s return value becomes the next call\'s argument.</p>',
        solution=r'''
def f(x):
    return 2 * x + 3

def g(x):
    return x * x - 1

def h(x):
    return -x

q = int(input())
for _ in range(q):
    x, word = input().split()
    x = int(x)
    for letter in word:
        if letter == 'f':
            x = f(x)
        elif letter == 'g':
            x = g(x)
        else:
            x = h(x)
    print(x)
''',
        alt=r'''
table = {'f': lambda x: x + x + 3, 'g': lambda x: (x - 1) * (x + 1), 'h': lambda x: 0 - x}
for _ in range(int(input())):
    x, word = input().split()
    x = int(x)
    for letter in word:
        x = table[letter](x)
    print(x)
''',
        tests=lambda r: [lines(3, '0 f', '0 g', '0 h'), lines(2, '5 ggggg', '-5 ggggg'), lines(2, '-5 fffff', '1 hhhhh')] + [
            many(r, r.randint(1, 100), lambda: f'{r.randint(-5, 5)} {"".join(r.choice("fgh") for _ in range(r.randint(1, 5)))}') for _ in range(6)],
    ),
    Problem(
        slug='binary-by-hand', title='Binary by Hand', level=2,
        statement='''<p>Write your own converter to binary, without <code>bin</code> or <code>format</code>:</p>
<pre>def to_binary(n):
    ...   # return the binary digits of n as text, e.g. 6 -&gt; '110'</pre>
<p>For every number print its binary form and how many 1s it contains.</p>''',
        input='<p>The first line holds <code>q</code>. Each of the next <code>q</code> lines holds one integer <code>n</code>.</p>',
        output='<p><code>q</code> lines: the binary text, a space, and the number of 1 digits.</p>',
        constraints='<p>1 ≤ q ≤ 100; 0 ≤ n ≤ 10<sup>9</sup>.</p>',
        examples=[('4\n6\n1\n0\n255\n', '110 2\n1 1\n0 0\n11111111 8\n')],
        hint='<p>Repeat while <code>n &gt; 0</code>: the last binary digit is <code>n % 2</code>; put it in <em>front</em> of the text so far, then halve with <code>n //= 2</code>. Zero needs a special case, because the loop never runs for it.</p>',
        solution=r'''
def to_binary(n):
    if n == 0:
        return '0'
    digits = ''
    while n > 0:
        digits = str(n % 2) + digits
        n //= 2
    return digits

q = int(input())
for _ in range(q):
    b = to_binary(int(input()))
    print(b, b.count('1'))
''',
        alt=r'''
for _ in range(int(input())):
    n = int(input())
    print(f'{n:b}', bin(n).count('1'))
''',
        tests=lambda r: [lines(1, 0), lines(3, 1000000000, 1, 2), lines(3, 1023, 1024, 1025)] + [
            many(r, r.randint(1, 100), lambda: r.randint(0, 10 ** 9)) for _ in range(3)] + [
            many(r, r.randint(1, 100), lambda: r.randint(0, 40)) for _ in range(3)],
    ),
    Problem(
        slug='pascal-rows', title='Row After Row', level=2,
        statement='''<p>In Pascal's triangle every row starts and ends with 1, and each number in between is the sum of
the two numbers above it:</p>
<pre>1
1 1
1 2 1
1 3 3 1</pre>
<p>Write a function that receives one row as a list and <strong>returns the next row</strong> as a new list:</p>
<pre>def next_row(row):
    ...</pre>
<p>Print the first <code>n</code> rows by calling it again and again, feeding each result back in.</p>''',
        input='<p>One line with <code>n</code>.</p>',
        output='<p><code>n</code> lines: the rows, numbers separated by single spaces.</p>',
        constraints='<p>1 ≤ n ≤ 20.</p>',
        examples=[('4\n', '1\n1 1\n1 2 1\n1 3 3 1\n'), ('1\n', '1\n')],
        hint='<p>The new row is <code>[1]</code>, then <code>row[i] + row[i + 1]</code> for every neighbouring pair, then <code>1</code> again. In the main program: <code>row = next_row(row)</code>.</p>',
        solution=r'''
def next_row(row):
    new = [1]
    for i in range(len(row) - 1):
        new.append(row[i] + row[i + 1])
    new.append(1)
    return new

n = int(input())
row = [1]
for _ in range(n):
    print(*row)
    row = next_row(row)
''',
        alt=r'''
from math import comb
n = int(input())
for i in range(n):
    print(' '.join(str(comb(i, k)) for k in range(i + 1)))
''',
        tests=[str(n) for n in (1, 2, 3, 5, 7, 10, 13, 16, 20)],
    ),
    Problem(
        slug='same-at-both-ends', title='Same at Both Ends', level=2,
        statement='''<p>Write two tiny functions and combine them:</p>
<pre>def first_digit(n): ...
def last_digit(n): ...</pre>
<p>From a list of numbers, print those whose first digit equals their last digit, in their original order.
(A one-digit number always qualifies.)</p>''',
        input='<p>The first line holds <code>n</code>. The second line holds <code>n</code> positive integers.</p>',
        output='<p>One line with the qualifying numbers separated by spaces, or the word <code>none</code>.</p>',
        constraints='<p>1 ≤ n ≤ 100; every number is between 1 and 10<sup>9</sup>.</p>',
        examples=[('6\n121 45 7 9009 10 3333\n', '121 7 9009 3333\n'), ('2\n10 23\n', 'none\n')],
        hint='<p>The last digit is <code>n % 10</code>. For the first digit, keep dividing by 10 (<code>n //= 10</code>) while the number is 10 or more.</p>',
        solution=r'''
def first_digit(n):
    while n >= 10:
        n //= 10
    return n

def last_digit(n):
    return n % 10

n = int(input())
keep = []
for x in map(int, input().split()):
    if first_digit(x) == last_digit(x):
        keep.append(x)
if keep:
    print(*keep)
else:
    print('none')
''',
        alt=r'''
input()
keep = [w for w in input().split() if w[0] == w[-1]]
print(' '.join(keep) if keep else 'none')
''',
        tests=lambda r: [lines(1, 1), lines(1, 10), lines(3, '1000000000 1000000001 999999999')] + [
            (lambda n, hi: lines(n, ints(rl(r, n, 1, hi))))(r.randint(1, 100), hi) for hi in (30, 200, 200, 10 ** 9, 10 ** 9)] + [
            lines(4, '12 23 34 45')],
    ),
    Problem(
        slug='pig-latin', title='Pig Latin', level=2,
        statement='''<p>Pig Latin is a word game. Each word is changed like this:</p>
<ul>
    <li>If it starts with a vowel (<code>a e i o u</code>), add <code>way</code>: <code>apple</code> → <code>appleway</code>.</li>
    <li>Otherwise move all the letters before the first vowel to the end and add <code>ay</code>:
        <code>string</code> → <code>ingstray</code>, <code>cat</code> → <code>atcay</code>.</li>
</ul>
<p>Write <code>is_vowel(ch)</code> and <code>pig(word)</code>, where <code>pig</code> calls <code>is_vowel</code>.
Translate a whole sentence.</p>''',
        input='<p>One line with lowercase words separated by single spaces. Every word contains at least one of the vowels <code>a e i o u</code>.</p>',
        output='<p>One line: the translated words, separated by single spaces.</p>',
        constraints='<p>1 to 50 words, each with 1 to 15 letters.</p>',
        examples=[('the cat ate an apple\n', 'ethay atcay ateway anway appleway\n'), ('string\n', 'ingstray\n')],
        hint='<p>In <code>pig</code>, find the position <code>i</code> of the first vowel with a loop. The answer is <code>word[i:] + word[:i] + \'ay\'</code>, with the special ending when <code>i</code> is 0.</p>',
        solution=r'''
def is_vowel(ch):
    return ch in 'aeiou'

def pig(word):
    i = 0
    while not is_vowel(word[i]):
        i += 1
    if i == 0:
        return word + 'way'
    return word[i:] + word[:i] + 'ay'

words = input().split()
print(' '.join(pig(w) for w in words))
''',
        alt=r'''
import re
out = []
for w in input().split():
    m = re.match(r'([^aeiou]*)(.*)', w)
    out.append(w + 'way' if not m.group(1) else m.group(2) + m.group(1) + 'ay')
print(' '.join(out))
''',
        tests=lambda r: ['a', 'i', 'shrimp', 'up to the sea and back', 'egg ice under art', 'school three smile chair play green'] + [
            ' '.join(r.choice(WORDS) for _ in range(r.randint(1, 50))) for _ in range(5)],
    ),
    Problem(
        slug='nearest-shop', title='The Nearest Shop', level=2,
        statement='''<p>A town is laid out as a grid of streets, so the distance between two places is the number of blocks
you walk: left/right plus up/down. Write</p>
<pre>def blocks(x1, y1, x2, y2):
    ...   # |x1 - x2| + |y1 - y2|</pre>
<p>For every house find the nearest shop. If two shops are equally near, take the one with the smaller number.</p>''',
        input='<p>The first line holds <code>s</code> and <code>h</code>. The next <code>s</code> lines hold the positions <code>x y</code> of shops 1 to <code>s</code>. The next <code>h</code> lines hold the positions of the houses.</p>',
        output='<p><code>h</code> lines: for each house, the number of its nearest shop and the distance to it.</p>',
        constraints='<p>1 ≤ s, h ≤ 50; coordinates are integers between −1000 and 1000.</p>',
        examples=[('2 3\n0 0\n10 0\n1 1\n9 -1\n5 0\n', '1 2\n2 2\n1 5\n', '<p>The last house is 5 blocks from both shops, so shop 1 wins.</p>')],
        hint='<p>For each house, loop over the shops in order and remember the best distance and its shop number. Replace them only when a distance is <em>strictly</em> smaller: that keeps the smaller number on a tie.</p>',
        solution=r'''
def blocks(x1, y1, x2, y2):
    return abs(x1 - x2) + abs(y1 - y2)

s, h = map(int, input().split())
shops = [list(map(int, input().split())) for _ in range(s)]
for _ in range(h):
    x, y = map(int, input().split())
    best, best_at = None, 0
    for k in range(s):
        d = blocks(x, y, shops[k][0], shops[k][1])
        if best is None or d < best:
            best, best_at = d, k + 1
    print(best_at, best)
''',
        alt=r'''
s, h = map(int, input().split())
shops = [tuple(map(int, input().split())) for _ in range(s)]
for _ in range(h):
    x, y = map(int, input().split())
    d, k = min((abs(x - a) + abs(y - b), i + 1) for i, (a, b) in enumerate(shops))
    print(k, d)
''',
        tests=lambda r: [lines('1 1', '0 0', '0 0'), lines('2 2', '-1000 -1000', '1000 1000', '0 0', '1000 -1000'), lines('3 1', '1 0', '0 1', '-1 0', '0 0')] + [
            (lambda s, h, z: lines(f'{s} {h}', *[ints(rl(r, 2, -z, z)) for _ in range(s + h)]))(r.randint(1, 50), r.randint(1, 50), z) for z in (2, 3, 10, 1000, 1000, 1000)],
    ),
    Problem(
        slug='right-angle', title='Right Angle?', level=2,
        statement='''<p>Three sticks make a right-angled triangle exactly when the square of the longest equals the sum of the
squares of the other two (3, 4, 5 is the famous example). Write</p>
<pre>def is_right(a, b, c):
    ...   # True or False; the three lengths may come in any order</pre>''',
        input='<p>The first line holds <code>q</code>. Each of the next <code>q</code> lines holds three positive integers.</p>',
        output='<p><code>q</code> lines: <code>yes</code> or <code>no</code>.</p>',
        constraints='<p>1 ≤ q ≤ 100; every length is between 1 and 10<sup>6</sup>.</p>',
        examples=[('4\n3 4 5\n5 3 4\n13 5 12\n2 3 4\n', 'yes\nyes\nyes\nno\n')],
        hint='<p>Sort the three numbers inside the function: <code>x, y, z = sorted([a, b, c])</code>. Then <code>z</code> is the longest, and you only need one comparison.</p>',
        solution=r'''
def is_right(a, b, c):
    x, y, z = sorted([a, b, c])
    return x * x + y * y == z * z

q = int(input())
for _ in range(q):
    a, b, c = map(int, input().split())
    print('yes' if is_right(a, b, c) else 'no')
''',
        alt=r'''
for _ in range(int(input())):
    a, b, c = map(int, input().split())
    m = max(a, b, c)
    print('yes' if a * a + b * b + c * c == 2 * m * m else 'no')
''',
        tests=lambda r: [lines(1, '1 1 1'), lines(3, '600000 800000 1000000', '1000000 600000 800000', '999999 1000000 1')] + [
            many(r, r.randint(1, 100), lambda: (lambda t, k: ints(r.sample([t[0] * k, t[1] * k, t[2] * k + r.choice([0, 0, 1])], 3)))(
                r.choice([(3, 4, 5), (5, 12, 13), (8, 15, 17), (7, 24, 25), (20, 21, 29)]), r.randint(1, 30))) for _ in range(4)] + [
            many(r, r.randint(1, 100), lambda: ints(rl(r, 3, 1, 15))) for _ in range(3)],
    ),
    Problem(
        slug='first-second-third', title='1st, 2nd, 3rd', level=2,
        statement='''<p>Results lists say 1st, 2nd, 3rd, 4th … Write a function that returns a number with its correct
English ending:</p>
<pre>def ordinal(n):
    ...   # 1 -&gt; '1st', 22 -&gt; '22nd', 13 -&gt; '13th'</pre>
<ul>
    <li>Numbers ending in 1 get <code>st</code>, in 2 get <code>nd</code>, in 3 get <code>rd</code>.</li>
    <li>All others get <code>th</code>.</li>
    <li>But numbers ending in 11, 12 or 13 get <code>th</code>: 11th, 112th, 213th.</li>
</ul>''',
        input='<p>The first line holds <code>q</code>. The second line holds <code>q</code> positive integers.</p>',
        output='<p><code>q</code> lines: each number with its ending.</p>',
        constraints='<p>1 ≤ q ≤ 100; 1 ≤ n ≤ 10<sup>9</sup>.</p>',
        examples=[('7\n1 2 3 4 11 21 112\n', '1st\n2nd\n3rd\n4th\n11th\n21st\n112th\n')],
        hint='<p>Check the exception first: if <code>n % 100</code> is 11, 12 or 13, return with <code>th</code> straight away. After that only <code>n % 10</code> matters.</p>',
        solution=r'''
def ordinal(n):
    if n % 100 in (11, 12, 13):
        return str(n) + 'th'
    if n % 10 == 1:
        return str(n) + 'st'
    if n % 10 == 2:
        return str(n) + 'nd'
    if n % 10 == 3:
        return str(n) + 'rd'
    return str(n) + 'th'

q = int(input())
for n in map(int, input().split()):
    print(ordinal(n))
''',
        alt=r'''
input()
for w in input().split():
    two = w[-2:]
    end = 'th' if len(two) == 2 and two[0] == '1' else {'1': 'st', '2': 'nd', '3': 'rd'}.get(w[-1], 'th')
    print(w + end)
''',
        tests=lambda r: [lines(1, 1), lines(6, '10 11 12 13 14 20'), lines(6, '101 111 1011 1013 1000000000 999999993'), lines(5, '22 23 31 42 53')] + [
            (lambda q, hi: lines(q, ints(rl(r, q, 1, hi))))(r.randint(1, 100), hi) for hi in (130, 130, 1300, 10 ** 9, 10 ** 9)],
    ),
    Problem(
        slug='one-cat-two-cats', title='One Cat, Two Cats', level=2,
        statement='''<p>"1 box, 2 boxes; 1 city, 3 cities." Write a function that returns the plural of an English word,
following these rules in this order:</p>
<ol>
    <li>Words ending in <code>s</code>, <code>x</code>, <code>z</code>, <code>ch</code> or <code>sh</code> add <code>es</code>.</li>
    <li>Words ending in <code>y</code> after a consonant change the <code>y</code> to <code>ies</code>
        (but <code>day</code> → <code>days</code>, because <code>a</code> is a vowel).</li>
    <li>All other words add <code>s</code>.</li>
</ol>
<pre>def plural(word): ...
def label(count, word): ...    # '1 cat', '2 cats', '0 cats'  (uses plural)</pre>''',
        input='<p>The first line holds <code>q</code>. Each of the next <code>q</code> lines holds a count and a lowercase word.</p>',
        output='<p><code>q</code> lines: the count and the word, in the plural unless the count is exactly 1.</p>',
        constraints='<p>1 ≤ q ≤ 100; 0 ≤ count ≤ 1000; a word has 2 to 15 letters.</p>',
        examples=[('6\n1 cat\n2 cat\n3 box\n0 city\n4 day\n5 dish\n', '1 cat\n2 cats\n3 boxes\n0 cities\n4 days\n5 dishes\n', '<p>Zero takes the plural too: "0 cities".</p>')],
        hint='<p><code>word.endswith((\'s\', \'x\', \'z\', \'ch\', \'sh\'))</code> tests several endings at once. For rule 2 look at the second-last letter: <code>word[-2] not in \'aeiou\'</code>.</p>',
        solution=r'''
def plural(word):
    if word.endswith(('s', 'x', 'z', 'ch', 'sh')):
        return word + 'es'
    if word.endswith('y') and word[-2] not in 'aeiou':
        return word[:-1] + 'ies'
    return word + 's'

def label(count, word):
    if count == 1:
        return '1 ' + word
    return str(count) + ' ' + plural(word)

q = int(input())
for _ in range(q):
    count, word = input().split()
    print(label(int(count), word))
''',
        alt=r'''
import re
for _ in range(int(input())):
    c, w = input().split()
    if c != '1':
        if re.search(r'(s|x|z|ch|sh)$', w):
            w += 'es'
        elif re.search(r'[^aeiou]y$', w):
            w = w[:-1] + 'ies'
        else:
            w += 's'
    print(c, w)
''',
        tests=lambda r: [lines(2, '1 fly', '2 fly'), lines(4, '0 guy', '1000 buzz', '7 watch', '1 watch'), lines(3, '2 my', '2 ay', '2 sh')] + [
            many(r, r.randint(1, 100), lambda: f'{r.choice([0, 1, 1, 2, 3, r.randint(0, 1000)])} {r.choice(NOUNS)}') for _ in range(6)],
    ),
    Problem(
        slug='dollars-and-cents', title='Dollars and Cents', level=2,
        statement='''<p>A program stores money as whole cents so that nothing is lost to rounding. For people it must be
shown properly. Write</p>
<pre>def money(cents):
    ...   # 305 -&gt; '$3.05',  7 -&gt; '$0.07',  -1250 -&gt; '-$12.50'</pre>
<p>Print each amount of the list in this form, and then their total.</p>''',
        input='<p>The first line holds <code>n</code>. The second line holds <code>n</code> integers: amounts in cents (negative means money owed).</p>',
        output='<p><code>n</code> lines with the amounts, then one line with the total.</p>',
        constraints='<p>1 ≤ n ≤ 100; every amount is between −10<sup>7</sup> and 10<sup>7</sup>.</p>',
        examples=[('4\n305 7 -1250 2000\n', '$3.05\n$0.07\n-$12.50\n$20.00\n$10.62\n')],
        hint='<p>Handle the sign first: remember whether the amount is negative and continue with <code>abs(cents)</code>. Dollars are <code>// 100</code>, cents are <code>% 100</code>, printed with two digits: <code>f\'{c:02d}\'</code>.</p>',
        solution=r'''
def money(cents):
    sign = '-' if cents < 0 else ''
    cents = abs(cents)
    return f'{sign}${cents // 100}.{cents % 100:02d}'

n = int(input())
amounts = list(map(int, input().split()))
for a in amounts:
    print(money(a))
print(money(sum(amounts)))
''',
        alt=r'''
input()
amounts = list(map(int, input().split()))
for a in amounts + [sum(amounts)]:
    text = str(abs(a)).zfill(3)
    print(('-' if a < 0 else '') + '$' + text[:-2] + '.' + text[-2:])
''',
        tests=lambda r: [lines(1, 0), lines(2, '-1 1'), lines(3, '-99 -100 -101'), lines(2, '10000000 -10000000'), lines(3, '5 50 500')] + [
            (lambda n, hi: lines(n, ints(rl(r, n, -hi, hi))))(r.randint(1, 100), hi) for hi in (150, 150, 10 ** 7, 10 ** 7)],
    ),
    Problem(
        slug='around-the-board', title='Around the Board', level=2,
        statement='''<p>A board game has <code>size</code> squares in a circle, numbered 0 to <code>size − 1</code>. After the
last square comes square 0 again. Write</p>
<pre>def move(position, steps, size):
    ...   # the square you land on; negative steps go backwards</pre>
<p>A piece starts on square 0. Print where it stands after each move.</p>''',
        input='<p>The first line holds <code>size</code> and <code>n</code>. The second line holds <code>n</code> integers: the steps of each move.</p>',
        output='<p><code>n</code> lines: the position after each move.</p>',
        constraints='<p>1 ≤ size ≤ 1000; 1 ≤ n ≤ 100; each move is between −10 000 and 10 000 steps.</p>',
        examples=[('10 5\n3 9 -5 -8 20\n', '3\n2\n7\n9\n9\n')],
        hint='<p><code>(position + steps) % size</code> does all the work. In Python the result of <code>%</code> with a positive right side is never negative, so backwards moves wrap correctly too.</p>',
        solution=r'''
def move(position, steps, size):
    return (position + steps) % size

size, n = map(int, input().split())
position = 0
for steps in map(int, input().split()):
    position = move(position, steps, size)
    print(position)
''',
        alt=r'''
size, n = map(int, input().split())
p = 0
for steps in map(int, input().split()):
    d = 1 if steps > 0 else -1
    for _ in range(abs(steps)):
        p += d
        if p == size:
            p = 0
        if p < 0:
            p = size - 1
    print(p)
''',
        tests=lambda r: [lines('1 3', '5 -5 0'), lines('1000 2', '10000 -10000'), lines('2 4', '1 1 -1 -3')] + [
            (lambda size, n: lines(f'{size} {n}', ints(rl(r, n, -3 * size - 5, 3 * size + 5))))(r.randint(1, 12), r.randint(1, 100)) for _ in range(3)] + [
            (lambda size, n: lines(f'{size} {n}', ints(rl(r, n, -10000, 10000))))(r.randint(1, 1000), r.randint(1, 100)) for _ in range(3)],
    ),
    Problem(
        slug='frame-it', title='Frame It', level=2,
        statement='''<p>Write a function that puts a frame around a word and <strong>returns the three lines as one text</strong>
(with line breaks inside it). The frame character has a default value:</p>
<pre>def frame(text, ch='*'):
    ...</pre>
<p><code>print(frame('hi'))</code> shows</p>
<pre>******
* hi *
******</pre>
<p>and <code>print(frame('hi', '#'))</code> shows the same with <code>#</code>.</p>''',
        input='<p>The first line holds <code>q</code>. Each of the next <code>q</code> lines holds a word, or a word, a space and one frame character.</p>',
        output='<p>Three lines for each query: the framed words, one directly after the other.</p>',
        constraints='<p>1 ≤ q ≤ 30; a word has 1 to 20 letters; the frame character is one of <code># + = @ o</code>.</p>',
        examples=[('2\nhi\nPython #\n', '******\n* hi *\n******\n##########\n# Python #\n##########\n')],
        hint='<p>The top and bottom lines are <code>ch * (len(text) + 4)</code>. Join the three lines with <code>\'\\n\'</code>, the line-break character, and return that one text.</p>',
        solution=r'''
def frame(text, ch='*'):
    edge = ch * (len(text) + 4)
    return edge + '\n' + ch + ' ' + text + ' ' + ch + '\n' + edge

q = int(input())
for _ in range(q):
    parts = input().split()
    if len(parts) == 1:
        print(frame(parts[0]))
    else:
        print(frame(parts[0], parts[1]))
''',
        alt=r'''
q = int(input())
for _ in range(q):
    parts = input().split() + ['*']
    text, ch = parts[0], parts[1]
    width = len(text) + 4
    print(ch * width)
    print(f'{ch} {text} {ch}')
    print(ch * width)
''',
        tests=lambda r: [lines(1, 'a'), lines(2, 'o o', 'x @'), lines(1, 'abcdefghijklmnopqrst =')] + [
            many(r, r.randint(1, 30), lambda: (lambda w: w if r.random() < 0.4 else f'{w} {r.choice("#+=@o")}')(r.choice(WORDS + NAMES))) for _ in range(6)],
    ),
    Problem(
        slug='time-together', title='Time Together', level=2,
        statement='''<p>Ana is at the park from minute <code>a</code> to minute <code>b</code>, and Ben from minute
<code>c</code> to minute <code>d</code>. For how many minutes are both there? Write</p>
<pre>def overlap(a, b, c, d):
    ...   # length of the time both are present; 0 if they never meet</pre>''',
        input='<p>The first line holds <code>q</code>. Each of the next <code>q</code> lines holds <code>a b c d</code>.</p>',
        output='<p><code>q</code> lines: the minutes spent together.</p>',
        constraints='<p>1 ≤ q ≤ 100; 0 ≤ a &lt; b ≤ 10<sup>6</sup>; 0 ≤ c &lt; d ≤ 10<sup>6</sup>.</p>',
        examples=[('4\n10 50 30 90\n0 10 10 20\n5 100 20 30\n40 60 0 10\n', '20\n0\n10\n0\n', '<p>In the first line both are present from minute 30 to minute 50.</p>')],
        hint='<p>The shared time starts at the <em>later</em> of the two arrivals and ends at the <em>earlier</em> of the two departures. If that end is not after that start, the answer is 0.</p>',
        solution=r'''
def overlap(a, b, c, d):
    start = max(a, c)
    end = min(b, d)
    if end > start:
        return end - start
    return 0

q = int(input())
for _ in range(q):
    a, b, c, d = map(int, input().split())
    print(overlap(a, b, c, d))
''',
        alt=r'''
for _ in range(int(input())):
    a, b, c, d = map(int, input().split())
    if a > c:
        a, b, c, d = c, d, a, b
    print(0 if c >= b else min(b, d) - c)
''',
        tests=lambda r: [lines(1, '0 1 0 1'), lines(3, '0 1000000 0 1000000', '0 1 999999 1000000', '0 500000 500000 1000000')] + [
            many(r, r.randint(1, 100), lambda: ints(sorted(r.sample(range(0, 15), 2)) + sorted(r.sample(range(0, 15), 2)))) for _ in range(4)] + [
            many(r, r.randint(1, 100), lambda: ints(sorted(r.sample(range(0, 10 ** 6 + 1), 2)) + sorted(r.sample(range(0, 10 ** 6 + 1), 2)))) for _ in range(3)],
    ),
    # ── Level 3 ──────────────────────────────────────────────────────────
    Problem(
        slug='nine-digits-three-numbers', title='Nine Digits, Three Numbers', level=3,
        statement='''<p>Use each of the digits 1, 2, …, 9 <strong>exactly once</strong> to write three three-digit numbers
whose sizes are in the ratio <code>A : B : C</code>. For the ratio 1 : 2 : 3 one answer is 192, 384, 576:
the second is twice the first, the third is three times the first, and together they use all nine digits.</p>
<p>Find <em>all</em> answers for the given ratio. Build your search around a checker function:</p>
<pre>def uses_all_nine(p, q, r):
    ...   # True if the digits of p, q and r are exactly 1 to 9, each once</pre>''',
        input='<p>One line with three integers <code>A</code>, <code>B</code> and <code>C</code>.</p>',
        output='<p>One line per answer with the three numbers, in increasing order of the first number. If there is no answer, print <code>none</code>.</p>',
        constraints='<p>1 ≤ A, B, C ≤ 999.</p>',
        examples=[('1 2 3\n', '192 384 576\n219 438 657\n273 546 819\n327 654 981\n'), ('1 1 1\n', 'none\n'),
                  ('3 2 1\n', '576 384 192\n657 438 219\n819 546 273\n981 654 327\n')],
        hint='<p>Do not loop over three numbers: 900 × 900 × 900 tries is far too many. First shrink the ratio (2 : 4 : 6 is the same as 1 : 2 : 3; divide by the greatest common divisor). Then the three numbers must be <code>k × A</code>, <code>k × B</code>, <code>k × C</code> for some whole number <code>k</code>: one loop over <code>k</code> is enough. For the checker, join the three numbers into one text and look at its length, its set of characters and whether it contains a zero.</p>',
        solution=r'''
def gcd(a, b):
    while b:
        a, b = b, a % b
    return a

def uses_all_nine(p, q, r):
    text = str(p) + str(q) + str(r)
    return len(text) == 9 and '0' not in text and len(set(text)) == 9

a, b, c = map(int, input().split())
g = gcd(gcd(a, b), c)
a, b, c = a // g, b // g, c // g
found = False
for k in range(1, 1000):
    p, q, r = k * a, k * b, k * c
    if max(p, q, r) > 999:
        break
    if uses_all_nine(p, q, r):
        print(p, q, r)
        found = True
if not found:
    print('none')
''',
        alt=r'''
from itertools import permutations
a, b, c = map(int, input().split())
out = []
for d in permutations(range(1, 10)):
    p = d[0] * 100 + d[1] * 10 + d[2]
    if p * b % a:
        continue
    q = d[3] * 100 + d[4] * 10 + d[5]
    if p * b != q * a:
        continue
    r = d[6] * 100 + d[7] * 10 + d[8]
    if p * c == r * a:
        out.append((p, q, r))
out.sort()
for t in out:
    print(*t)
if not out:
    print('none')
''',
        explanation='<p>Only a few hundred values of <code>k</code> are tried, and each try is one call of the checker. Because <code>k</code> grows, the first number grows too, so the answers come out already sorted.</p>',
        tests=['2 4 6', '123 456 789', '1 3 2', '3 6 9', '1 2 4', '4 5 6', '2 3 1', '999 999 999', '1 3 5', '2 3 4', '7 8 9', '1 4 7',
               '3 1 2', '246 492 738', '1 2 5', '5 3 1', '2 5 7', '3 4 5', '1 5 9', '4 3 2'],
    ),
    Problem(
        slug='matrix-to-the-power', title='A Matrix to the Power k', level=3,
        statement='''<p>Multiplying two <code>n × n</code> matrices gives a new one: the cell in row <code>i</code>, column
<code>j</code> is row <code>i</code> of the first matrix times column <code>j</code> of the second, added up:
<code>c[i][j] = a[i][0]·b[0][j] + a[i][1]·b[1][j] + …</code></p>
<p>Write a function that takes two matrices and returns their product, and use it again and again to compute
<code>M<sup>k</sup></code> = M × M × … × M (<code>k</code> times).</p>
<pre>def multiply(a, b):
    ...   # return the product as a new matrix</pre>
<p><code>M<sup>0</sup></code> is the identity matrix: 1 on the main diagonal and 0 everywhere else.</p>''',
        input='<p>The first line holds <code>n</code> and <code>k</code>. The next <code>n</code> lines hold the matrix.</p>',
        output='<p><code>n</code> lines: the matrix <code>M<sup>k</sup></code>.</p>',
        constraints='<p>1 ≤ n ≤ 5; 0 ≤ k ≤ 10; every number is between −3 and 3.</p>',
        examples=[('2 3\n1 1\n1 0\n', '3 2\n2 1\n'), ('2 0\n3 -1\n2 2\n', '1 0\n0 1\n')],
        hint='<p>Start with <code>result</code> = the identity matrix and do <code>result = multiply(result, m)</code> exactly <code>k</code> times. Inside <code>multiply</code> you need three loops: over <code>i</code>, over <code>j</code>, and over the position <code>t</code> that runs along the row and down the column.</p>',
        solution=r'''
def multiply(a, b):
    n = len(a)
    c = []
    for i in range(n):
        row = []
        for j in range(n):
            total = 0
            for t in range(n):
                total += a[i][t] * b[t][j]
            row.append(total)
        c.append(row)
    return c

def identity(n):
    return [[1 if i == j else 0 for j in range(n)] for i in range(n)]

n, k = map(int, input().split())
m = [list(map(int, input().split())) for _ in range(n)]
result = identity(n)
for _ in range(k):
    result = multiply(result, m)
for row in result:
    print(*row)
''',
        alt=r'''
n, k = map(int, input().split())
m = [list(map(int, input().split())) for _ in range(n)]

def mul(a, b):
    cols = list(zip(*b))
    return [[sum(x * y for x, y in zip(row, col)) for col in cols] for row in a]

def power(m, k):
    if k == 0:
        return [[int(i == j) for j in range(n)] for i in range(n)]
    half = power(m, k // 2)
    sq = mul(half, half)
    return mul(m, sq) if k % 2 else sq

for row in power(m, k):
    print(*row)
''',
        tests=lambda r: [lines('1 0', 3), lines('1 10', -3), lines('5 10', *['3 3 3 3 3'] * 5), lines('3 1', '1 2 3', '0 -1 2', '3 3 -3')] + [
            (lambda n, k: lines(f'{n} {k}', *grid(r, n, n, -3, 3)))(r.randint(1, 5), r.randint(0, 10)) for _ in range(7)],
    ),
    Problem(
        slug='lucky-tickets', title='Lucky Tickets', level=3,
        statement='''<p>Bus tickets carry six-digit numbers from 000000 to 999999. A ticket is <em>lucky</em> when the sum of
its first three digits equals the sum of its last three digits: 123006 is lucky (1 + 2 + 3 = 0 + 0 + 6), and so
is 000000.</p>
<p>Count the lucky tickets with numbers from <code>a</code> to <code>b</code>. Split the work into two functions,
the second calling the first:</p>
<pre>def digit_sum(n): ...
def is_lucky(ticket): ...</pre>''',
        input='<p>One line with <code>a</code> and <code>b</code>, written without leading zeros.</p>',
        output='<p>One line: the number of lucky tickets from <code>a</code> to <code>b</code>, both included.</p>',
        constraints='<p>0 ≤ a ≤ b ≤ 999 999; b − a ≤ 50 000.</p>',
        examples=[('0 1001\n', '2\n', '<p>000000 and 001001.</p>'), ('123006 123006\n', '1\n'), ('100 999\n', '0\n')],
        hint='<p>You do not need text or leading zeros: the first three digits are <code>ticket // 1000</code> and the last three are <code>ticket % 1000</code>. Compare their digit sums.</p>',
        solution=r'''
def digit_sum(n):
    total = 0
    while n > 0:
        total += n % 10
        n //= 10
    return total

def is_lucky(ticket):
    return digit_sum(ticket // 1000) == digit_sum(ticket % 1000)

a, b = map(int, input().split())
count = 0
for t in range(a, b + 1):
    if is_lucky(t):
        count += 1
print(count)
''',
        alt=r'''
a, b = map(int, input().split())
sums = [sum(map(int, str(x))) for x in range(1000)]
count = 0
for t in range(a, b + 1):
    s = f'{t:06d}'
    if sums[int(s[:3])] == sums[int(s[3:])]:
        count += 1
print(count)
''',
        tests=lambda r: ['0 0', '0 50000', '949999 999999', '999999 999999', '1 999', '499999 500001', '99999 100100'] + [
            (lambda a: f'{a} {min(999999, a + r.randint(0, 50000))}')(r.randint(0, 999999)) for _ in range(5)],
    ),
    Problem(
        slug='sudoku-referee', title='The Sudoku Referee', level=3,
        statement='''<p>A finished sudoku is a 9 × 9 grid of the digits 1 to 9. It is correct when every <strong>row</strong>,
every <strong>column</strong> and each of the nine 3 × 3 <strong>boxes</strong> contains all the digits 1 to 9.</p>
<p>That is 27 checks of the same kind, so write the check once:</p>
<pre>def all_nine(values):
    ...   # True if the list holds 1, 2, ..., 9 in some order</pre>
<p>Then collect each row, each column and each box into a list and pass it to the function.</p>''',
        input='<p>Nine lines with nine digits each (1 to 9), separated by spaces.</p>',
        output='<p><code>valid</code> or <code>invalid</code>.</p>',
        examples=[('1 2 3 4 5 6 7 8 9\n4 5 6 7 8 9 1 2 3\n7 8 9 1 2 3 4 5 6\n2 3 4 5 6 7 8 9 1\n5 6 7 8 9 1 2 3 4\n8 9 1 2 3 4 5 6 7\n3 4 5 6 7 8 9 1 2\n6 7 8 9 1 2 3 4 5\n9 1 2 3 4 5 6 7 8\n', 'valid\n'),
                  ('2 3 4 5 6 7 8 9 1\n4 5 6 7 8 9 1 2 3\n7 8 9 1 2 3 4 5 6\n1 2 3 4 5 6 7 8 9\n5 6 7 8 9 1 2 3 4\n8 9 1 2 3 4 5 6 7\n3 4 5 6 7 8 9 1 2\n6 7 8 9 1 2 3 4 5\n9 1 2 3 4 5 6 7 8\n', 'invalid\n',
                   '<p>Two rows of the first grid were swapped. Every row and every column is still fine, but the top-left box now holds 2 3 4, 4 5 6, 7 8 9: two 4s and no 1.</p>')],
        hint='<p><code>sorted(values) == [1, 2, 3, 4, 5, 6, 7, 8, 9]</code> is the whole checker. A box starts at row <code>r</code> and column <code>c</code> where both are 0, 3 or 6; collect <code>g[r + i][c + j]</code> for <code>i</code> and <code>j</code> from 0 to 2.</p>',
        solution=r'''
def all_nine(values):
    return sorted(values) == [1, 2, 3, 4, 5, 6, 7, 8, 9]

def valid(g):
    for i in range(9):
        if not all_nine(g[i]):
            return False
        column = [g[r][i] for r in range(9)]
        if not all_nine(column):
            return False
    for r in range(0, 9, 3):
        for c in range(0, 9, 3):
            box = []
            for i in range(3):
                for j in range(3):
                    box.append(g[r + i][c + j])
            if not all_nine(box):
                return False
    return True

g = [list(map(int, input().split())) for _ in range(9)]
print('valid' if valid(g) else 'invalid')
''',
        alt=r'''
g = [input().split() for _ in range(9)]
seen = set()
for i in range(9):
    for j in range(9):
        v = g[i][j]
        seen.add(('row', i, v))
        seen.add(('col', j, v))
        seen.add(('box', i // 3, j // 3, v))
print('valid' if len(seen) == 243 else 'invalid')
''',
        explanation='<p>The second example shows why the boxes need their own check: rows and columns alone are not enough.</p>',
        tests=lambda r: [sudoku_text(sudoku(r)) for _ in range(5)] + [
            sudoku_broken(r, kind) for kind in ('rows-across-bands', 'cols-across-bands', 'swap-in-row', 'swap-in-col', 'one-cell', 'one-cell',
                                                'rows-across-bands', 'swap-in-row')] + [lines(*['1 2 3 4 5 6 7 8 9'] * 9), lines(*['5 5 5 5 5 5 5 5 5'] * 9)],
    ),
    Problem(
        slug='print-a-table', title='Print a Table', level=3,
        statement='''<p>Print a table of words with a frame, each column just wide enough for its longest entry. The first
row is the header. For the input rows <code>name age</code>, <code>Ada 12</code>, <code>Bartholomew 9</code> the
table is</p>
<pre>+-------------+-----+
| name        | age |
+-------------+-----+
| Ada         | 12  |
| Bartholomew | 9   |
+-------------+-----+</pre>
<p>Every cell is padded on the right with spaces to the width of its column, with one extra space on each side.
A border line stands above the header, below the header and at the very end.</p>
<p>Two functions make this easy: one that <strong>returns</strong> a border line for a list of widths, and one
that returns a text line for a list of cells and the widths.</p>''',
        input='<p>The first line holds <code>n</code> and <code>m</code>. Each of the next <code>n</code> lines holds <code>m</code> entries without spaces inside them; the first of these lines is the header.</p>',
        output='<p>The table: <code>n + 3</code> lines.</p>',
        constraints='<p>1 ≤ n ≤ 20; 1 ≤ m ≤ 6; an entry has 1 to 12 characters.</p>',
        examples=[('3 2\nname age\nAda 12\nBartholomew 9\n', '+-------------+-----+\n| name        | age |\n+-------------+-----+\n| Ada         | 12  |\n| Bartholomew | 9   |\n+-------------+-----+\n'),
                  ('1 1\nx\n', '+---+\n| x |\n+---+\n+---+\n', '<p>Only a header: the border below the header and the final border both appear.</p>')],
        hint='<p>First read all rows and compute <code>widths[j]</code> = the longest entry in column <code>j</code>. <code>cell.ljust(w)</code> pads a text with spaces on the right. A border piece for one column is <code>\'-\' * (w + 2)</code>; join the pieces with <code>\'+\'</code> and add a <code>+</code> at both ends.</p>',
        solution=r'''
def border(widths):
    line = '+'
    for w in widths:
        line += '-' * (w + 2) + '+'
    return line

def text_line(cells, widths):
    line = '|'
    for j in range(len(cells)):
        line += ' ' + cells[j].ljust(widths[j]) + ' |'
    return line

n, m = map(int, input().split())
rows = [input().split() for _ in range(n)]
widths = []
for j in range(m):
    widths.append(max(len(row[j]) for row in rows))
print(border(widths))
print(text_line(rows[0], widths))
print(border(widths))
for row in rows[1:]:
    print(text_line(row, widths))
print(border(widths))
''',
        alt=r'''
n, m = map(int, input().split())
rows = [input().split() for _ in range(n)]
w = [max(map(len, col)) for col in zip(*rows)]
bar = '+' + '+'.join('-' * (x + 2) for x in w) + '+'
out = [bar]
for i, row in enumerate(rows):
    out.append('| ' + ' | '.join(f'{c:<{x}}' for c, x in zip(row, w)) + ' |')
    if i == 0:
        out.append(bar)
out.append(bar)
print('\n'.join(out))
''',
        tests=lambda r: [lines('2 1', 'a', 'abcdefghijkl'), lines('1 6', 'a bb ccc dddd eeeee ffffff'), lines('2 2', 'x y', 'x y')] + [
            (lambda n, m: lines(f'{n} {m}', *[' '.join(r.choice(WORDS + NAMES + [str(r.randint(0, 99999))]) [:12] for _ in range(m)) for _ in range(n)]))(
                r.randint(1, 20), r.randint(1, 6)) for _ in range(6)],
    ),
    Problem(
        slug='whole-square-root', title='The Whole Square Root', level=3,
        statement='''<p>For huge numbers <code>n ** 0.5</code> is not exact: decimal numbers in Python only keep about 16
digits. Write your own function that works with whole numbers only:</p>
<pre>def whole_root(n):
    ...   # the largest whole number r with r * r &lt;= n</pre>
<p>So <code>whole_root(17)</code> is 4 and <code>whole_root(16)</code> is 4. A loop that tries r = 1, 2, 3, …
is far too slow here: the root can be as large as a billion.</p>''',
        input='<p>The first line holds <code>q</code>. Each of the next <code>q</code> lines holds one integer <code>n</code>.</p>',
        output='<p><code>q</code> lines: the whole square root of each number.</p>',
        constraints='<p>1 ≤ q ≤ 100; 0 ≤ n ≤ 10<sup>18</sup>.</p>',
        examples=[('5\n17\n16\n0\n1\n999999999999999999\n', '4\n4\n0\n1\n999999999\n')],
        hint='<p>Guess in the middle, like the "higher or lower" game. Keep a range <code>lo</code> to <code>hi</code> that surely contains the answer (0 to 10<sup>9</sup>). Try <code>mid = (lo + hi + 1) // 2</code>: if <code>mid * mid &lt;= n</code> the answer is at least <code>mid</code>, so <code>lo = mid</code>; otherwise <code>hi = mid - 1</code>. About 30 guesses are enough.</p>',
        solution=r'''
def whole_root(n):
    lo, hi = 0, 10 ** 9
    while lo < hi:
        mid = (lo + hi + 1) // 2
        if mid * mid <= n:
            lo = mid
        else:
            hi = mid - 1
    return lo

q = int(input())
for _ in range(q):
    print(whole_root(int(input())))
''',
        alt=r'''
from math import isqrt
for _ in range(int(input())):
    print(isqrt(int(input())))
''',
        explanation='<p>Each guess halves the range, so a billion possibilities shrink to one in about 30 steps. This "halve the range" idea is called binary search.</p>',
        tests=lambda r: [lines(1, 0), lines(3, 10 ** 18, 10 ** 18 - 1, 1), lines(4, 2, 3, 4, 8)] + [
            many(r, r.randint(1, 100), lambda: (lambda k: k * k + r.choice([-1, 0, 1, 2 * k]))(r.randint(1, 10 ** 9 - 1))) for _ in range(3)] + [
            many(r, r.randint(1, 100), lambda: r.randint(0, 10 ** 18)) for _ in range(2)] + [many(r, 60, lambda: r.randint(0, 200))],
    ),
    Problem(
        slug='polynomial-and-slope', title='A Polynomial and Its Slope', level=3,
        statement='''<p>A polynomial such as <code>x² − 3x + 2</code> is stored as the list of its coefficients, highest power
first: <code>[1, -3, 2]</code>. Write two functions that work on such lists:</p>
<pre>def evaluate(coefs, x):
    ...   # the value of the polynomial at x

def derivative(coefs):
    ...   # return the coefficient list of the derivative</pre>
<p>The derivative is found term by term: <code>a·x<sup>k</sup></code> becomes <code>k·a·x<sup>k−1</sup></code>,
and the constant term disappears. So <code>x² − 3x + 2</code> becomes <code>2x − 3</code>, the list
<code>[2, -3]</code>. The derivative of a constant is <code>[0]</code>.</p>
<p>For each <code>x</code> print the value of the polynomial and the value of its derivative. Notice that
<code>evaluate</code> serves for both.</p>''',
        input='<p>The first line holds the degree <code>d</code>. The second line holds the <code>d + 1</code> coefficients, highest power first. The third line holds <code>q</code>, and the fourth line holds <code>q</code> values of <code>x</code>.</p>',
        output='<p><code>q</code> lines, each with two numbers: the polynomial at <code>x</code> and its derivative at <code>x</code>.</p>',
        constraints='<p>0 ≤ d ≤ 8; 1 ≤ q ≤ 50; coefficients and x are integers between −10 and 10.</p>',
        examples=[('2\n1 -3 2\n3\n0 3 -1\n', '2 -3\n2 3\n6 -5\n'), ('0\n7\n2\n5 -5\n', '7 0\n7 0\n')],
        hint='<p>Evaluate without any powers: start with <code>result = 0</code> and for each coefficient do <code>result = result * x + c</code>. For the derivative, the coefficient at position <code>i</code> belongs to the power <code>d − i</code>.</p>',
        solution=r'''
def evaluate(coefs, x):
    result = 0
    for c in coefs:
        result = result * x + c
    return result

def derivative(coefs):
    d = len(coefs) - 1
    if d == 0:
        return [0]
    new = []
    for i in range(d):
        new.append(coefs[i] * (d - i))
    return new

d = int(input())
coefs = list(map(int, input().split()))
slope = derivative(coefs)
q = int(input())
for x in map(int, input().split()):
    print(evaluate(coefs, x), evaluate(slope, x))
''',
        alt=r'''
d = int(input())
c = list(map(int, input().split()))
input()
for x in map(int, input().split()):
    v = sum(c[i] * x ** (d - i) for i in range(d + 1))
    s = sum(c[i] * (d - i) * x ** (d - i - 1) for i in range(d))
    print(v, s)
''',
        tests=lambda r: [lines(0, 0, 1, 0), lines(1, '2 5', 3, '-10 0 10'), lines(8, ints([10] * 9), 2, '10 -10'), lines(3, '0 0 0 4', 2, '1 2')] + [
            (lambda d, q: lines(d, ints(rl(r, d + 1, -10, 10)), q, ints(rl(r, q, -10, 10))))(r.randint(0, 8), r.randint(1, 50)) for _ in range(6)],
    ),
    Problem(
        slug='triangles-with-perimeter', title='Right Triangles with a Given Perimeter', level=3,
        statement='''<p>The sides 3, 4, 5 form a right-angled triangle because 3² + 4² = 5², and its perimeter is 12.
Find <em>all</em> right-angled triangles with whole-number sides <code>a &lt; b &lt; c</code> whose perimeter is
exactly <code>p</code>.</p>
<p>Use a checker function and a search around it:</p>
<pre>def is_right(a, b, c):
    ...   # True if a*a + b*b == c*c</pre>''',
        input='<p>One line with <code>p</code>.</p>',
        output='<p>One line per triangle with <code>a b c</code>, in increasing order of <code>a</code>. If there is none, print <code>none</code>.</p>',
        constraints='<p>1 ≤ p ≤ 1000.</p>',
        examples=[('12\n', '3 4 5\n'), ('120\n', '20 48 52\n24 45 51\n30 40 50\n'), ('11\n', 'none\n')],
        hint='<p>Loop over <code>a</code> and <code>b</code> only, with <code>b &gt; a</code>. The third side is not a guess: it must be <code>c = p − a − b</code>. Keep the triple if <code>c &gt; b</code> and the checker says yes.</p>',
        solution=r'''
def is_right(a, b, c):
    return a * a + b * b == c * c

p = int(input())
found = False
for a in range(1, p):
    for b in range(a + 1, p):
        c = p - a - b
        if c <= b:
            break
        if is_right(a, b, c):
            print(a, b, c)
            found = True
if not found:
    print('none')
''',
        alt=r'''
p = int(input())
out = []
for a in range(1, p // 3 + 1):
    top, bottom = p * (p - 2 * a), 2 * (p - a)
    if top % bottom == 0:
        b = top // bottom
        c = p - a - b
        if a < b < c:
            out.append(f'{a} {b} {c}')
print('\n'.join(out) if out else 'none')
''',
        tests=[str(p) for p in (1, 12, 24, 30, 60, 84, 90, 120, 240, 420, 720, 840, 999, 1000, 13, 500)],
    ),
    Problem(
        slug='bowling-score', title='Bowling Score', level=3,
        statement='''<p>A game of ten-pin bowling has 10 frames. In each frame you get up to two rolls to knock down 10 pins.</p>
<ul>
    <li><strong>Open frame</strong> (fewer than 10 pins with two rolls): the frame scores the pins knocked down.</li>
    <li><strong>Spare</strong> (10 pins with two rolls): the frame scores 10 plus the pins of your <em>next roll</em>.</li>
    <li><strong>Strike</strong> (10 pins with the first roll; the frame then has only that one roll): the frame scores
        10 plus the pins of your <em>next two rolls</em>.</li>
    <li>After a spare or a strike in the 10th frame you get one or two extra rolls. They only serve as the bonus for
        that frame.</li>
</ul>
<p>Given all the rolls of complete games, compute the final scores. Small helper functions such as
<code>is_strike(rolls, i)</code> and <code>is_spare(rolls, i)</code> keep the main scoring function readable.</p>''',
        input='<p>The first line holds <code>t</code>. Each of the next <code>t</code> lines holds the rolls of one complete, valid game: the pins knocked down by each roll.</p>',
        output='<p><code>t</code> lines: the score of each game.</p>',
        constraints='<p>1 ≤ t ≤ 50; a game has between 11 and 21 rolls.</p>',
        examples=[('4\n10 10 10 10 10 10 10 10 10 10 10 10\n9 0 9 0 9 0 9 0 9 0 9 0 9 0 9 0 9 0 9 0\n5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5\n10 7 3 9 0 10 0 8 8 2 0 6 10 10 10 8 1\n', '300\n90\n150\n167\n',
                   '<p>Last game, frame by frame: 20, 19, 9, 18, 8, 10, 6, 30, 28, 19, which add up to 167.</p>')],
        hint='<p>Walk through the rolls with an index <code>i</code> and do exactly 10 frames. Strike: add <code>10 + rolls[i+1] + rolls[i+2]</code> and move <code>i</code> by 1. Spare: add <code>10 + rolls[i+2]</code> and move by 2. Otherwise add the two rolls and move by 2. Because you stop after 10 frames, the extra rolls at the end are only ever used as bonuses.</p>',
        solution=r'''
def is_strike(rolls, i):
    return rolls[i] == 10

def is_spare(rolls, i):
    return rolls[i] + rolls[i + 1] == 10

def score(rolls):
    total = 0
    i = 0
    for frame in range(10):
        if is_strike(rolls, i):
            total += 10 + rolls[i + 1] + rolls[i + 2]
            i += 1
        elif is_spare(rolls, i):
            total += 10 + rolls[i + 2]
            i += 2
        else:
            total += rolls[i] + rolls[i + 1]
            i += 2
    return total

t = int(input())
for _ in range(t):
    print(score(list(map(int, input().split()))))
''',
        alt=r'''
for _ in range(int(input())):
    rolls = list(map(int, input().split()))
    times = [1] * (len(rolls) + 2)
    i = 0
    for frame in range(9):
        if rolls[i] == 10:
            times[i + 1] += 1
            times[i + 2] += 1
            i += 1
        else:
            if rolls[i] + rolls[i + 1] == 10:
                times[i + 2] += 1
            i += 2
    print(sum(p * k for p, k in zip(rolls, times)))
''',
        tests=lambda r: [lines(1, ints([0] * 20)), lines(2, ints([10] * 9 + [10, 0, 0]), ints([0, 10] * 10 + [10])), lines(1, ints([1, 9] * 9 + [0, 0]))] + [
            many(r, r.randint(1, 50), lambda: bowling_game(r, s)) for s in (0.0, 0.2, 0.3, 0.5, 0.8, 0.3)],
    ),
    Problem(
        slug='word-wrap', title='Word Wrap', level=3,
        statement='''<p>A text editor breaks a long line of words into lines of at most <code>w</code> characters. It fills
each line greedily: a word goes on the current line if it still fits (with one space before it), otherwise it
starts a new line. Words are never split.</p>
<p>Write a function that <strong>returns a list of lines</strong>:</p>
<pre>def wrap(words, w):
    ...</pre>''',
        input='<p>The first line holds <code>w</code>. The second line holds the words, separated by single spaces.</p>',
        output='<p>The wrapped text, one line per line, with no spaces at the ends of lines.</p>',
        constraints='<p>1 ≤ w ≤ 60; 1 to 200 words; no word is longer than <code>w</code>.</p>',
        examples=[('10\nthe quick brown fox jumps over the lazy dog\n', 'the quick\nbrown fox\njumps over\nthe lazy\ndog\n'), ('3\na b c\n', 'a b\nc\n')],
        hint='<p>Keep the current line as a text. For each word: if the line is empty, the word starts it; else if <code>len(line) + 1 + len(word) &lt;= w</code>, add a space and the word; otherwise append the line to the result list and start a new line with this word. Do not forget the last line after the loop.</p>',
        solution=r'''
def wrap(words, w):
    result = []
    line = ''
    for word in words:
        if line == '':
            line = word
        elif len(line) + 1 + len(word) <= w:
            line += ' ' + word
        else:
            result.append(line)
            line = word
    result.append(line)
    return result

w = int(input())
for line in wrap(input().split(), w):
    print(line)
''',
        alt=r'''
import textwrap
w = int(input())
print('\n'.join(textwrap.wrap(input(), w)))
''',
        tests=lambda r: [lines(1, 'a'), lines(1, 'a i a i'), lines(60, 'a ' * 29 + 'a'), lines(8, 'function function return'), lines(5, 'ab cd e fg h')] + [
            (lambda w: lines(w, ' '.join(r.choice([x for x in WORDS if len(x) <= w]) for _ in range(r.randint(1, 200)))))(w) for w in (2, 5, 8, 9, 20, 40, 60)],
    ),
    Problem(
        slug='repeating-decimals', title='Decimals That Repeat', level=3,
        statement='''<p>Dividing 1 by 4 gives 0.25 and stops. Dividing 1 by 6 gives 0.1666…, where the 6 repeats for ever;
we write that as <code>0.1(6)</code>, with the repeating block in brackets. More examples:
<code>1/3 = 0.(3)</code>, <code>22/7 = 3.(142857)</code>, <code>6/3 = 2</code>.</p>
<p>Write a function that receives the two numbers and <strong>returns the decimal as text</strong> in this form.
Do it with whole numbers only, the way long division works on paper.</p>
<pre>def decimal(a, b):
    ...</pre>''',
        input='<p>The first line holds <code>q</code>. Each of the next <code>q</code> lines holds <code>a</code> and <code>b</code>.</p>',
        output='<p><code>q</code> lines: <code>a / b</code> as a decimal. No decimal point if the result is a whole number.</p>',
        constraints='<p>1 ≤ q ≤ 50; 0 ≤ a ≤ 10<sup>6</sup>; 1 ≤ b ≤ 1000.</p>',
        examples=[('6\n1 4\n1 6\n1 3\n22 7\n6 3\n1 12\n', '0.25\n0.1(6)\n0.(3)\n3.(142857)\n2\n0.08(3)\n')],
        hint='<p>Long division: the whole part is <code>a // b</code>, the remainder is <code>r = a % b</code>. Then repeat: multiply <code>r</code> by 10; the next digit is <code>r // b</code>; the new remainder is <code>r % b</code>. The digits start repeating exactly when a <em>remainder</em> shows up that you have seen before. Remember for each remainder at which digit position it first appeared (a dict is perfect); that position is where the bracket opens.</p>',
        solution=r'''
def decimal(a, b):
    whole = a // b
    r = a % b
    if r == 0:
        return str(whole)
    digits = ''
    seen = {}
    while r != 0 and r not in seen:
        seen[r] = len(digits)
        r *= 10
        digits += str(r // b)
        r %= b
    if r == 0:
        return str(whole) + '.' + digits
    start = seen[r]
    return str(whole) + '.' + digits[:start] + '(' + digits[start:] + ')'

q = int(input())
for _ in range(q):
    a, b = map(int, input().split())
    print(decimal(a, b))
''',
        alt=r'''
for _ in range(int(input())):
    a, b = map(int, input().split())
    whole, r = divmod(a, b)
    rems, digs = [], []
    while r and r not in rems:
        rems.append(r)
        d, r = divmod(r * 10, b)
        digs.append(str(d))
    if not digs:
        print(whole)
    elif r == 0:
        print(f'{whole}.{"".join(digs)}')
    else:
        k = rems.index(r)
        print(f'{whole}.{"".join(digs[:k])}({"".join(digs[k:])})')
''',
        explanation='<p>There are only <code>b − 1</code> possible non-zero remainders, so the division must either stop or run into an old remainder after at most <code>b − 1</code> digits. From that point on, everything repeats.</p>',
        tests=lambda r: [lines(1, '0 7'), lines(4, '1 997', '1 1000', '1000000 1', '999999 1000'), lines(5, '1 7', '1 28', '5 6', '1 9', '10 11'), lines(3, '1 2', '1 8', '3 40')] + [
            many(r, r.randint(1, 50), lambda: f'{r.randint(0, 60)} {r.randint(1, 30)}') for _ in range(3)] + [
            many(r, 15, lambda: f'{r.randint(0, 10 ** 6)} {r.randint(1, 1000)}') for _ in range(3)],
    ),
    Problem(
        slug='determinant-from-helpers', title='A Determinant from Helpers', level=3,
        statement='''<p>The <em>determinant</em> of a 2 × 2 matrix is one number computed from its four cells:</p>
<pre>| a b |
| c d |   has determinant  a*d - b*c</pre>
<p>For a 3 × 3 matrix, walk along the top row. For each top cell, cross out its row and its column; a 2 × 2
matrix remains. Multiply the top cell by the determinant of that small matrix, and combine the three results
with the signs plus, minus, plus:</p>
<pre>| a b c |
| d e f |   =  a * det2(e, f, h, i)  -  b * det2(d, f, g, i)  +  c * det2(d, e, g, h)
| g h i |</pre>
<p>Write <code>det2(a, b, c, d)</code> first, then <code>det3(m)</code>, which receives a 3 × 3 matrix and calls
<code>det2</code> three times.</p>''',
        input='<p>The first line holds <code>t</code>. Then follow <code>t</code> matrices, each as three lines of three integers.</p>',
        output='<p><code>t</code> lines: the determinant of each matrix.</p>',
        constraints='<p>1 ≤ t ≤ 30; every number is between −100 and 100.</p>',
        examples=[('3\n1 0 0\n0 1 0\n0 0 1\n1 2 3\n4 5 6\n7 8 9\n2 0 1\n1 3 2\n1 1 4\n', '1\n0\n18\n',
                   '<p>Last matrix: 2 × (3·4 − 2·1) − 0 × (1·4 − 2·1) + 1 × (1·1 − 3·1) = 20 − 0 − 2 = 18.</p>')],
        hint='<p>Inside <code>det3</code>, the cells are <code>m[0][0]</code> … <code>m[2][2]</code>. Write the three calls out one by one, exactly as in the formula; be careful with the minus in the middle.</p>',
        solution=r'''
def det2(a, b, c, d):
    return a * d - b * c

def det3(m):
    return (m[0][0] * det2(m[1][1], m[1][2], m[2][1], m[2][2])
            - m[0][1] * det2(m[1][0], m[1][2], m[2][0], m[2][2])
            + m[0][2] * det2(m[1][0], m[1][1], m[2][0], m[2][1]))

t = int(input())
for _ in range(t):
    m = [list(map(int, input().split())) for _ in range(3)]
    print(det3(m))
''',
        alt=r'''
for _ in range(int(input())):
    (a, b, c), (d, e, f), (g, h, i) = [list(map(int, input().split())) for _ in range(3)]
    print(a * e * i + b * f * g + c * d * h - c * e * g - b * d * i - a * f * h)
''',
        tests=lambda r: [lines(1, '0 0 0', '0 0 0', '0 0 0'), lines(1, '100 -100 100', '-100 100 100', '100 100 -100'), lines(2, '0 1 0', '1 0 0', '0 0 1', '1 2 3', '1 2 3', '4 5 6')] + [
            (lambda t, s: lines(t, *[row for _ in range(t) for row in grid(r, 3, 3, -s, s)]))(r.randint(1, 30), s) for s in (2, 2, 9, 100, 100, 100)],
    ),
    Problem(
        slug='rail-fence', title='The Rail Fence Cipher', level=3,
        statement='''<p>The rail fence cipher writes a message in a zigzag over <code>k</code> rows (the "rails"): down to the
bottom row, up to the top row, down again, … Then the rows are read one after the other. With 3 rails,
<code>WEAREDISCOVERED</code> is written as</p>
<pre>W . . . E . . . C . . . R . .
. E . R . D . S . O . E . E .
. . A . . . I . . . V . . . D</pre>
<p>and the secret text is <code>WECR</code> + <code>ERDSOEE</code> + <code>AIVD</code> = <code>WECRERDSOEEAIVD</code>.</p>
<p>Write two functions that undo each other:</p>
<pre>def encode(text, k): ...
def decode(text, k): ...</pre>
<p>A third function that both of them call makes this much easier: one that returns, for a message of length
<code>n</code>, the list of the rail number of every position (for <code>n = 7</code>, <code>k = 3</code>:
<code>[0, 1, 2, 1, 0, 1, 2]</code>).</p>''',
        input='<p>The first line holds <code>q</code>. Each of the next <code>q</code> lines holds a letter (<code>E</code> to encode, <code>D</code> to decode), the number of rails <code>k</code>, and a text of capital letters.</p>',
        output='<p><code>q</code> lines: the encoded or decoded texts.</p>',
        constraints='<p>1 ≤ q ≤ 50; 2 ≤ k ≤ 10; a text has 1 to 60 letters.</p>',
        examples=[('4\nE 3 WEAREDISCOVERED\nD 3 WECRERDSOEEAIVD\nE 2 HELLO\nD 2 HLOEL\n', 'WECRERDSOEEAIVD\nWEAREDISCOVERED\nHLOEL\nHELLO\n')],
        hint='<p>For the rail list, walk with a position <code>row</code> and a direction <code>step</code> (+1 or −1), turning around at row 0 and row <code>k − 1</code>. To encode, collect for rail 0, then rail 1, … the letters whose position is on that rail. To decode, go through the positions in exactly that same order and hand out the letters of the secret text one by one, putting each at its position.</p>',
        solution=r'''
def rails(n, k):
    rows = []
    row, step = 0, 1
    for _ in range(n):
        rows.append(row)
        if row == 0:
            step = 1
        elif row == k - 1:
            step = -1
        row += step
    return rows

def encode(text, k):
    rows = rails(len(text), k)
    out = ''
    for r in range(k):
        for i in range(len(text)):
            if rows[i] == r:
                out += text[i]
    return out

def decode(text, k):
    rows = rails(len(text), k)
    result = [''] * len(text)
    used = 0
    for r in range(k):
        for i in range(len(text)):
            if rows[i] == r:
                result[i] = text[used]
                used += 1
    return ''.join(result)

q = int(input())
for _ in range(q):
    kind, k, text = input().split()
    if kind == 'E':
        print(encode(text, int(k)))
    else:
        print(decode(text, int(k)))
''',
        alt=r'''
for _ in range(int(input())):
    kind, k, text = input().split()
    k, n = int(k), len(text)
    period = 2 * (k - 1)
    rail = [min(i % period, period - i % period) for i in range(n)]
    order = sorted(range(n), key=lambda i: rail[i])
    if kind == 'E':
        print(''.join(text[i] for i in order))
    else:
        plain = [''] * n
        for j, i in enumerate(order):
            plain[i] = text[j]
        print(''.join(plain))
''',
        explanation='<p>Both directions use the same list of rail numbers and visit the positions in the same order; encoding <em>reads</em> letters in that order and decoding <em>writes</em> them. That is why sharing the helper function pays off.</p>',
        tests=lambda r: [lines(2, 'E 2 A', 'D 10 A'), lines(4, 'E 10 ABC', 'D 10 ABC', 'E 2 AB', 'D 2 AB'), lines(2, 'E 4 ABCDEFGHIJKLMNOPQRSTUVWXYZ', 'D 4 ABCDEFGHIJKLMNOPQRSTUVWXYZ')] + [
            many(r, r.randint(1, 50), lambda: f'{r.choice("ED")} {r.randint(2, 10)} {"".join(r.choice("ABCDEFGHIJKLMNOPQRSTUVWXYZ") for _ in range(r.randint(1, 60)))}') for _ in range(4)] + [
            many(r, r.randint(1, 50), lambda: f'{r.choice("ED")} {r.randint(2, 4)} {"".join(r.choice("ABCDEFGH") for _ in range(r.randint(1, 12)))}') for _ in range(2)],
    ),
]
