<?php

namespace App\Http\Requests;

use Closure;
use Illuminate\Contracts\Encryption\DecryptException;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Support\Facades\Crypt;

class StoreBookingRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        if ($this->filled('slot_token')) {
            return [
                'slot_token' => [
                    'required',
                    'string',
                    function (string $attribute, mixed $value, Closure $fail): void {
                        try {
                            $payload = Crypt::decrypt($value);
                        } catch (DecryptException) {
                            $fail('The selected slot is invalid.');

                            return;
                        }

                        if (! is_array($payload)
                            || ! isset($payload['doctor_id'], $payload['service_id'], $payload['starts_at'])
                            || ! is_string($payload['doctor_id'])
                            || ! is_string($payload['service_id'])
                            || ! is_string($payload['starts_at'])) {
                            $fail('The selected slot is invalid.');
                        }
                    },
                ],
            ];
        }

        return [
            'doctor_id' => 'required|exists:doctors,id',
            'service_id' => 'required|exists:services,id',
            'starts_at' => 'required|date|after:now',
        ];
    }
}
