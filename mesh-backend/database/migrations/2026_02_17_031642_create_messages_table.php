<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up()
{
    Schema::create('messages', function (Blueprint $table) {
        $table->id();
        $table->foreignId('node_id')->constrained();
        $table->enum('type', ['distress', 'regular', 'warning', 'info'])->default('regular');
        $table->text('content');
        $table->string('sender');
        $table->json('location')->nullable();
        $table->boolean('is_voice')->default(false);
        $table->string('voice_file')->nullable();
        $table->timestamps();
    });
}
    public function down()
    {
        Schema::dropIfExists('messages');
    }
};