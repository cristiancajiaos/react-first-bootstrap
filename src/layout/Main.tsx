import { Button, Container } from "react-bootstrap";

export const Main = () => {
  return (
    <main className="my-2">
      <Container fluid>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed non augue vel tellus iaculis ultricies. Quisque nulla risus, eleifend et nisl vitae, bibendum pretium ligula. Morbi placerat porta dui in mattis. Donec facilisis tincidunt ipsum id iaculis. Proin eleifend fermentum lacus a molestie. Sed lacus magna, sagittis at ipsum vitae, interdum ornare tellus. Fusce dictum dolor libero, vitae fringilla tellus tempor ac.</p>

        <p>Suspendisse blandit, leo ut vulputate sodales, justo nunc congue odio, non mattis nunc libero vitae quam. Suspendisse finibus nibh ac leo lacinia suscipit. Proin in blandit justo. Nulla luctus, ipsum non eleifend pretium, sem augue tincidunt leo, id malesuada est neque non velit. Quisque dapibus venenatis felis. Sed ut vulputate tellus. Etiam purus leo, suscipit at gravida quis, tristique at sem.</p>
        
        <p>Nunc a vulputate lectus. In tempor nulla sed purus porta, ac pellentesque metus rhoncus. Morbi quis laoreet orci. Quisque sit amet eros in orci consectetur sagittis vel eu ex. Nam mollis, mi ac pulvinar eleifend, erat lorem porttitor lorem, eu placerat ligula massa et mi. Nam lobortis posuere dui, eu porttitor elit posuere ac. Sed scelerisque est odio, sed pretium lectus consectetur vel. Quisque fringilla commodo turpis vehicula luctus. Vivamus vel urna a libero tempus fermentum eget fringilla nulla. In gravida ullamcorper nibh, vitae facilisis arcu interdum vel. Pellentesque ac lacus tristique, ultrices nibh in, tristique odio. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Vestibulum hendrerit orci ut velit ornare, id aliquam purus posuere. Nunc ut orci eget ante aliquet rutrum sed sed ligula. Praesent libero felis, consectetur ut efficitur eu, pretium at diam.</p>
        <Button variant="primary">
          Hello, world!
        </Button>
      </Container>
    </main>
  );
}