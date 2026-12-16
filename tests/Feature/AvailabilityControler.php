<?php

test('a guest cannot access availability', function () {
    $response = $this->get('availability');          // send a GET request as a guest
    $response->assertRedirect('/login'); // expects a redirect to that URL
});
