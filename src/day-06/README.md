# Day 6

## Puzzle 1

--- Day 6: Obscured Airfield ---

Visibility from the storms is so bad that you don't even notice the towering control tower until you're almost right next to it. Although there haven't been any planes in or out recently, an entire delivery of pixie dust is still here from one of the last planes that made it in. Since it's not a very safe substance to handle, the Elves shoo you away while they transfer it to the train.

Because no planes are flying, the airfield staff are taking this opportunity to install a completely new airfield lighting system. The lighting system is a large, square grid of lights; each light is connected to the orthogonally (not diagonally) adjacent lights by wires.

There's just one problem: the lighting system is currently all tangled up, and the Elves are having trouble untangling it. Fortunately, it comes with an instruction manual (your puzzle input) which describes which lights are connected to which other lights.

For example, suppose you had the following instruction manual:

```
7-8
6-9,8
1-4,6
5-7,6,2
9-2,4
3-1
8-3
```

Each line of text contains the ID of a light, a dash, and then a comma-separated list of other light IDs that the first light is connected to. So, the line 7-8 means "light 7 is connected to light 8", while the line 5-7,6,2 means "light 5 is connected to light 7, light 6, and light 2" (but says nothing about whether lights 7, 6, or 2 are connected with each other). Connections aren't directional; 1-2 means the same thing as 2-1.

Visually, the above example unfolds into the following shape:

```
4--9--2
|  |  |
1--6--5
|  |  |
3--8--7
```

To begin, the Elves would like to know the ID of the light which is exactly in the middle of the grid. In the above example, the ID of the light in the middle of the grid is 6.

Analyze the wire connections described in the instruction manual. What is the ID of the light which is exactly in the middle of the grid?

## Puzzle 2

Based on your analysis, the Elves start to untangle the giant grid of lights and wires. Directly connected lights are all the same distance apart, and the wires neatly form squares with lights at the corners. However, they quickly realize a new problem: they don't know the correct orientation for the grid!

Fortunately, the lighting system also comes with a method that can be used to set up the grid in exactly the correct orientation by putting the lights with IDs 1, 2, and 3 at specific coordinates:

- The light with ID 1 goes at coordinates 47,30.
- The light with ID 2 goes at coordinates 29,59.
- The light with ID 3 goes at coordinates 56,35.

After flipping and rotating the grid appropriately to line up those lights at the necessary positions, the lighting system is correctly oriented.

In the above example, if you were to instead place the light with ID 1 at 11,20, place the light with ID 2 at 10,22, and place the light with ID 3 at 12,20, then the light with ID 7 would end up at coordinates 12,22. (This example uses much smaller coordinates for light IDs 1, 2, and 3 because it unfolds into a much smaller shape than your actual input. Your actual input should use the three coordinates in the list above.)

Once the lighting system is correctly positioned, what are the coordinates of the light with ID 2026?

## Solution Strategy

- In the first puzzle, I first tried to use recursion to find the longest path to an edge node from any 4 connected node, but I could not get this to run.
- Next I realised that there were exactly 4 corner nodes, 156 edge nodes, and the rest were 4 nodes. It exactly made a grid of 41x41. This means every nodes is connected in the grid.
- I build the working solution which was to first find a corner node (any one which has only 2 connections)
- Next follow that corner node along one of the edge directions. An edge node has 3 connections (1 is the node where we came from, the other is the flat edge, and the third is a connection that goes inside the grid and connects to a node that will have 4 connections.)
- As we find each edge node we add the wire number to a matrix array grid.
- Once we have the full edge, then we can add all the subsequent rows.
- We follow a similar tactic, except each node now connects to 4 other nodes.
- We can automatically exclude the node we came from.
- From the three remaining connections we can check each one and find if it has a link to the node that is in the matrix grid one row up. This allows us to map out each full row, and we can repeat that for the entire grid.
- Finally we can find the exact center of the grid by dividing width and height by 2 and indexing the matrix array.

- For puzzle two, i just tried each of the 4 corners, until the postions of id 1, 2, and 3 aligned with the gaps as shown in the question. Then i found the offset for the row and column. Once i had that, i could find the ID requested and apply the same offsets to get the result.
