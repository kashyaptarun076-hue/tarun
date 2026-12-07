let x = 0
builder.teleportTo(pos(0, 0, 0))
while (x == 0) {
    builder.move(FORWARD, 1)
    builder.move(UP, 1)
    x += -1
    builder.tracePath(POLISHED_ANDESITE)
}
