<?php

namespace App\Services;

use App\Models\User;
use Illuminate\Support\Facades\Hash;
use Tymon\JWTAuth\Facades\JWTAuth;
use Illuminate\Support\Facades\Storage;

class AuthService
{
    /**
     * Register a new user.
     *
     * @param array $data
     * @return string
     */
    public function register(array $data)
    {
        $data['password'] = Hash::make($data['password']);
        
        if (isset($data['image']) && $data['image']) {
            $data['image'] = $this->uploadImage($data['image']);
        }
        
        $user = User::create($data);
        
        return JWTAuth::fromUser($user);
    }

    /**
     * Login a user.
     *
     * @param array $credentials
     * @return string|null
     */
    public function login(array $credentials)
    {
        if (!$token = JWTAuth::attempt($credentials)) {
            return null;
        }
        
        return $token;
    }

    /**
     * Upload user image.
     *
     * @param \Illuminate\Http\UploadedFile $image
     * @return string
     */
    private function uploadImage($image)
    {
        $filename = time() . '_' . uniqid() . '.' . $image->getClientOriginalExtension();
        $path = $image->storeAs('public/images', $filename);
        return Storage::url($path);
    }
}