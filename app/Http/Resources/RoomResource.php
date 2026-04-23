<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class RoomResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'room_number' => $this->room_number,
            'status' => $this->status,
            'occupant_name' => $this->occupant_name,
            'user_id' => $this->user_id,
            'room_type_id' => $this->room_type_id,
            'room_type' => $this->roomType,
        ];
    }
}
