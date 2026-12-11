export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "12.2.12"
  }
  public: {
    Tables: {
      app_settings: {
        Row: {
          description: string | null
          key: string
          updated_at: string
          value: string
        }
        ComputedFields: never
        Insert: {
          description?: string | null
          key: string
          updated_at?: string
          value: string
        }
        Update: {
          description?: string | null
          key?: string
          updated_at?: string
          value?: string
        }
        Relationships: []
      }
      bodybuilding_workouts: {
        Row: {
          created_at: string | null
          difficulty: string
          focus_area: string
          id: string
          notes: string | null
          title: string
          updated_at: string | null
          workout_content: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          difficulty: string
          focus_area: string
          id?: string
          notes?: string | null
          title: string
          updated_at?: string | null
          workout_content: string
        }
        Update: {
          created_at?: string | null
          difficulty?: string
          focus_area?: string
          id?: string
          notes?: string | null
          title?: string
          updated_at?: string | null
          workout_content?: string
        }
        Relationships: []
      }
      challenge_checkpoints: {
        Row: {
          challenge_id: string
          checked_at: string
          checkpoint_number: number
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          challenge_id: string
          checked_at?: string
          checkpoint_number: number
          id?: string
          user_id: string
        }
        Update: {
          challenge_id?: string
          checked_at?: string
          checkpoint_number?: number
          id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "challenge_checkpoints_challenge_id_fkey"
            columns: ["challenge_id"]
            isOneToOne: false
            referencedRelation: "monthly_challenges"
            referencedColumns: ["id"]
          },
        ]
      }
      course_invitations: {
        Row: {
          course_id: string
          created_at: string
          id: string
          message: string | null
          recipient_id: string
          responded_at: string | null
          sender_id: string
          status: string
        }
        ComputedFields: never
        Insert: {
          course_id: string
          created_at?: string
          id?: string
          message?: string | null
          recipient_id: string
          responded_at?: string | null
          sender_id: string
          status?: string
        }
        Update: {
          course_id?: string
          created_at?: string
          id?: string
          message?: string | null
          recipient_id?: string
          responded_at?: string | null
          sender_id?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "course_invitations_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
        ]
      }
      course_registrations: {
        Row: {
          attendance_marked_at: string | null
          attendance_marked_by: string | null
          attendance_status: string | null
          course_id: string
          had_real_cancel: boolean
          id: string
          is_accidental_cancel: boolean
          registered_at: string
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          attendance_marked_at?: string | null
          attendance_marked_by?: string | null
          attendance_status?: string | null
          course_id: string
          had_real_cancel?: boolean
          id?: string
          is_accidental_cancel?: boolean
          registered_at?: string
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          attendance_marked_at?: string | null
          attendance_marked_by?: string | null
          attendance_status?: string | null
          course_id?: string
          had_real_cancel?: boolean
          id?: string
          is_accidental_cancel?: boolean
          registered_at?: string
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "course_registrations_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
        ]
      }
      course_templates: {
        Row: {
          cancellation_deadline_minutes: number
          color: string | null
          created_at: string
          duration_minutes: number
          event_price: number | null
          hide_participants: boolean
          id: string
          is_event: boolean
          max_participants: number
          registration_deadline_minutes: number
          strength_exercise: string | null
          title: string
          trainer: string
          trainer_user_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          cancellation_deadline_minutes?: number
          color?: string | null
          created_at?: string
          duration_minutes: number
          event_price?: number | null
          hide_participants?: boolean
          id?: string
          is_event?: boolean
          max_participants: number
          registration_deadline_minutes?: number
          strength_exercise?: string | null
          title: string
          trainer: string
          trainer_user_id?: string | null
          updated_at?: string
        }
        Update: {
          cancellation_deadline_minutes?: number
          color?: string | null
          created_at?: string
          duration_minutes?: number
          event_price?: number | null
          hide_participants?: boolean
          id?: string
          is_event?: boolean
          max_participants?: number
          registration_deadline_minutes?: number
          strength_exercise?: string | null
          title?: string
          trainer?: string
          trainer_user_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "course_templates_trainer_user_id_fkey"
            columns: ["trainer_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      courses: {
        Row: {
          cancellation_deadline_minutes: number
          cancelled_due_to_low_attendance: boolean | null
          color: string | null
          course_date: string
          created_at: string
          duration_minutes: number
          end_time: string
          event_price: number | null
          hide_participants: boolean
          id: string
          is_cancelled: boolean
          is_event: boolean
          max_participants: number
          registration_deadline_minutes: number
          start_time: string
          strength_exercise: string | null
          template_id: string
          title: string
          trainer: string
          trainer_user_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          cancellation_deadline_minutes?: number
          cancelled_due_to_low_attendance?: boolean | null
          color?: string | null
          course_date: string
          created_at?: string
          duration_minutes: number
          end_time: string
          event_price?: number | null
          hide_participants?: boolean
          id?: string
          is_cancelled?: boolean
          is_event?: boolean
          max_participants: number
          registration_deadline_minutes: number
          start_time: string
          strength_exercise?: string | null
          template_id: string
          title: string
          trainer: string
          trainer_user_id?: string | null
          updated_at?: string
        }
        Update: {
          cancellation_deadline_minutes?: number
          cancelled_due_to_low_attendance?: boolean | null
          color?: string | null
          course_date?: string
          created_at?: string
          duration_minutes?: number
          end_time?: string
          event_price?: number | null
          hide_participants?: boolean
          id?: string
          is_cancelled?: boolean
          is_event?: boolean
          max_participants?: number
          registration_deadline_minutes?: number
          start_time?: string
          strength_exercise?: string | null
          template_id?: string
          title?: string
          trainer?: string
          trainer_user_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "courses_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "course_templates"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "courses_trainer_user_id_fkey"
            columns: ["trainer_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      credit_transactions: {
        Row: {
          amount: number
          balance_after: number
          created_at: string | null
          created_by: string | null
          description: string | null
          id: string
          reference_id: string | null
          transaction_type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          balance_after: number
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          id?: string
          reference_id?: string | null
          transaction_type: string
          user_id: string
        }
        Update: {
          amount?: number
          balance_after?: number
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          id?: string
          reference_id?: string | null
          transaction_type?: string
          user_id?: string
        }
        Relationships: []
      }
      crossfit_workouts: {
        Row: {
          author_nickname: string
          created_at: string | null
          id: string
          notes: string | null
          required_exercises: Json | null
          scaling_beginner: string | null
          scaling_rx: string | null
          scaling_scaled: string | null
          title: string
          updated_at: string | null
          workout_content: string
          workout_type: string
        }
        ComputedFields: never
        Insert: {
          author_nickname: string
          created_at?: string | null
          id?: string
          notes?: string | null
          required_exercises?: Json | null
          scaling_beginner?: string | null
          scaling_rx?: string | null
          scaling_scaled?: string | null
          title: string
          updated_at?: string | null
          workout_content: string
          workout_type: string
        }
        Update: {
          author_nickname?: string
          created_at?: string | null
          id?: string
          notes?: string | null
          required_exercises?: Json | null
          scaling_beginner?: string | null
          scaling_rx?: string | null
          scaling_scaled?: string | null
          title?: string
          updated_at?: string | null
          workout_content?: string
          workout_type?: string
        }
        Relationships: []
      }
      email_templates: {
        Row: {
          body: string
          created_at: string | null
          created_by: string | null
          id: string
          subject: string
          title: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          body: string
          created_at?: string | null
          created_by?: string | null
          id?: string
          subject: string
          title: string
          updated_at?: string | null
        }
        Update: {
          body?: string
          created_at?: string | null
          created_by?: string | null
          id?: string
          subject?: string
          title?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      guest_registrations: {
        Row: {
          booking_type: string
          course_id: string
          created_at: string
          guest_email: string
          guest_name: string
          id: string
          payment_status: string
          phone_country_code: string | null
          phone_number: string | null
          status: string
          ticket_id: string
        }
        ComputedFields: never
        Insert: {
          booking_type: string
          course_id: string
          created_at?: string
          guest_email: string
          guest_name: string
          id?: string
          payment_status?: string
          phone_country_code?: string | null
          phone_number?: string | null
          status?: string
          ticket_id: string
        }
        Update: {
          booking_type?: string
          course_id?: string
          created_at?: string
          guest_email?: string
          guest_name?: string
          id?: string
          payment_status?: string
          phone_country_code?: string | null
          phone_number?: string | null
          status?: string
          ticket_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "guest_registrations_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
        ]
      }
      gym_access_codes: {
        Row: {
          code: string
          created_at: string
          created_by: string | null
          description: string | null
          id: string
          is_active: boolean
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          code: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          is_active?: boolean
          updated_at?: string
        }
        Update: {
          code?: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          is_active?: boolean
          updated_at?: string
        }
        Relationships: []
      }
      inactive_member_details: {
        Row: {
          cancellations: number | null
          category: string
          created_at: string | null
          days_since_last_activity: number
          display_name: string | null
          first_name: string | null
          id: string
          last_activity_date: string | null
          last_name: string | null
          membership_type: string | null
          snapshot_date: string
          total_bookings: number | null
          total_training_sessions: number | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          cancellations?: number | null
          category: string
          created_at?: string | null
          days_since_last_activity: number
          display_name?: string | null
          first_name?: string | null
          id?: string
          last_activity_date?: string | null
          last_name?: string | null
          membership_type?: string | null
          snapshot_date: string
          total_bookings?: number | null
          total_training_sessions?: number | null
          user_id: string
        }
        Update: {
          cancellations?: number | null
          category?: string
          created_at?: string | null
          days_since_last_activity?: number
          display_name?: string | null
          first_name?: string | null
          id?: string
          last_activity_date?: string | null
          last_name?: string | null
          membership_type?: string | null
          snapshot_date?: string
          total_bookings?: number | null
          total_training_sessions?: number | null
          user_id?: string
        }
        Relationships: []
      }
      inactive_member_snapshots: {
        Row: {
          active_under_10_count: number
          active_under_10_percentage: number | null
          created_at: string | null
          days_10_15_count: number
          days_10_15_percentage: number | null
          days_15_21_count: number
          days_15_21_percentage: number | null
          days_21_plus_count: number
          days_21_plus_percentage: number | null
          id: string
          snapshot_date: string
          total_previously_active: number
        }
        ComputedFields: never
        Insert: {
          active_under_10_count?: number
          active_under_10_percentage?: number | null
          created_at?: string | null
          days_10_15_count?: number
          days_10_15_percentage?: number | null
          days_15_21_count?: number
          days_15_21_percentage?: number | null
          days_21_plus_count?: number
          days_21_plus_percentage?: number | null
          id?: string
          snapshot_date: string
          total_previously_active?: number
        }
        Update: {
          active_under_10_count?: number
          active_under_10_percentage?: number | null
          created_at?: string | null
          days_10_15_count?: number
          days_10_15_percentage?: number | null
          days_15_21_count?: number
          days_15_21_percentage?: number | null
          days_21_plus_count?: number
          days_21_plus_percentage?: number | null
          id?: string
          snapshot_date?: string
          total_previously_active?: number
        }
        Relationships: []
      }
      leaderboard_entries: {
        Row: {
          challenge_bonus_points: number
          created_at: string
          id: string
          month: number
          training_count: number | null
          updated_at: string
          user_id: string
          year: number
        }
        ComputedFields: never
        Insert: {
          challenge_bonus_points?: number
          created_at?: string
          id?: string
          month: number
          training_count?: number | null
          updated_at?: string
          user_id: string
          year: number
        }
        Update: {
          challenge_bonus_points?: number
          created_at?: string
          id?: string
          month?: number
          training_count?: number | null
          updated_at?: string
          user_id?: string
          year?: number
        }
        Relationships: []
      }
      member_favorites: {
        Row: {
          created_at: string
          favorite_user_id: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          favorite_user_id: string
          id?: string
          user_id: string
        }
        Update: {
          created_at?: string
          favorite_user_id?: string
          id?: string
          user_id?: string
        }
        Relationships: []
      }
      membership_credits: {
        Row: {
          card_type: string
          created_at: string
          credits_remaining: number
          credits_total: number
          flo_only: boolean
          id: string
          last_recharged_at: string | null
          prevention_course_1: boolean
          prevention_course_2: boolean
          updated_at: string
          user_id: string
          valid_until: string | null
          validity_start: string | null
        }
        ComputedFields: never
        Insert: {
          card_type?: string
          created_at?: string
          credits_remaining?: number
          credits_total?: number
          flo_only?: boolean
          id?: string
          last_recharged_at?: string | null
          prevention_course_1?: boolean
          prevention_course_2?: boolean
          updated_at?: string
          user_id: string
          valid_until?: string | null
          validity_start?: string | null
        }
        Update: {
          card_type?: string
          created_at?: string
          credits_remaining?: number
          credits_total?: number
          flo_only?: boolean
          id?: string
          last_recharged_at?: string | null
          prevention_course_1?: boolean
          prevention_course_2?: boolean
          updated_at?: string
          user_id?: string
          valid_until?: string | null
          validity_start?: string | null
        }
        Relationships: []
      }
      merch_order_items: {
        Row: {
          created_at: string
          id: string
          order_id: string
          price_per_item: number
          product_type: string
          quantity: number
          size: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          order_id: string
          price_per_item: number
          product_type: string
          quantity?: number
          size: string
        }
        Update: {
          created_at?: string
          id?: string
          order_id?: string
          price_per_item?: number
          product_type?: string
          quantity?: number
          size?: string
        }
        Relationships: [
          {
            foreignKeyName: "merch_order_items_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "merch_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      merch_orders: {
        Row: {
          created_at: string
          id: string
          is_paid: boolean
          notes: string | null
          total_amount: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_paid?: boolean
          notes?: string | null
          total_amount?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          is_paid?: boolean
          notes?: string | null
          total_amount?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      merch_settings: {
        Row: {
          created_at: string
          id: string
          is_ordering_open: boolean
          order_deadline: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_ordering_open?: boolean
          order_deadline?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          is_ordering_open?: boolean
          order_deadline?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      monthly_challenges: {
        Row: {
          bonus_points: number
          checkpoint_count: number
          created_at: string
          created_by: string
          description: string
          icon: string
          id: string
          is_archived: boolean
          is_primary: boolean
          is_recurring: boolean
          month: number
          title: string
          updated_at: string
          year: number
        }
        ComputedFields: never
        Insert: {
          bonus_points?: number
          checkpoint_count?: number
          created_at?: string
          created_by: string
          description: string
          icon?: string
          id?: string
          is_archived?: boolean
          is_primary?: boolean
          is_recurring?: boolean
          month: number
          title: string
          updated_at?: string
          year: number
        }
        Update: {
          bonus_points?: number
          checkpoint_count?: number
          created_at?: string
          created_by?: string
          description?: string
          icon?: string
          id?: string
          is_archived?: boolean
          is_primary?: boolean
          is_recurring?: boolean
          month?: number
          title?: string
          updated_at?: string
          year?: number
        }
        Relationships: []
      }
      never_active_member_details: {
        Row: {
          category: string
          created_at: string | null
          days_since_signup: number
          display_name: string | null
          first_name: string | null
          id: string
          last_name: string | null
          membership_type: string | null
          signup_date: string | null
          snapshot_date: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          category: string
          created_at?: string | null
          days_since_signup: number
          display_name?: string | null
          first_name?: string | null
          id?: string
          last_name?: string | null
          membership_type?: string | null
          signup_date?: string | null
          snapshot_date: string
          user_id: string
        }
        Update: {
          category?: string
          created_at?: string | null
          days_since_signup?: number
          display_name?: string | null
          first_name?: string | null
          id?: string
          last_name?: string | null
          membership_type?: string | null
          signup_date?: string | null
          snapshot_date?: string
          user_id?: string
        }
        Relationships: []
      }
      never_active_snapshots: {
        Row: {
          created_at: string | null
          days_0_7_count: number
          days_0_7_percentage: number | null
          days_15_21_count: number
          days_15_21_percentage: number | null
          days_21_plus_count: number
          days_21_plus_percentage: number | null
          days_8_14_count: number
          days_8_14_percentage: number | null
          id: string
          snapshot_date: string
          total_never_active: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          days_0_7_count?: number
          days_0_7_percentage?: number | null
          days_15_21_count?: number
          days_15_21_percentage?: number | null
          days_21_plus_count?: number
          days_21_plus_percentage?: number | null
          days_8_14_count?: number
          days_8_14_percentage?: number | null
          id?: string
          snapshot_date: string
          total_never_active?: number
        }
        Update: {
          created_at?: string | null
          days_0_7_count?: number
          days_0_7_percentage?: number | null
          days_15_21_count?: number
          days_15_21_percentage?: number | null
          days_21_plus_count?: number
          days_21_plus_percentage?: number | null
          days_8_14_count?: number
          days_8_14_percentage?: number | null
          id?: string
          snapshot_date?: string
          total_never_active?: number
        }
        Relationships: []
      }
      news: {
        Row: {
          attachments: Json | null
          author_id: string
          content: string
          created_at: string
          email_sent_at: string | null
          id: string
          is_published: boolean
          link_url: string | null
          published_at: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          attachments?: Json | null
          author_id: string
          content: string
          created_at?: string
          email_sent_at?: string | null
          id?: string
          is_published?: boolean
          link_url?: string | null
          published_at?: string
          title: string
          updated_at?: string
        }
        Update: {
          attachments?: Json | null
          author_id?: string
          content?: string
          created_at?: string
          email_sent_at?: string | null
          id?: string
          is_published?: boolean
          link_url?: string | null
          published_at?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      prevention_certificates: {
        Row: {
          cert_year: number
          created_at: string
          error: string | null
          id: string
          pdf_path: string | null
          period_from: string
          period_to: string
          recipient_email: string | null
          sent_at: string | null
          signature_date: string
          status: string
          units: number
          units_counted: number
          user_id: string
          validity_start: string
        }
        ComputedFields: never
        Insert: {
          cert_year: number
          created_at?: string
          error?: string | null
          id?: string
          pdf_path?: string | null
          period_from: string
          period_to: string
          recipient_email?: string | null
          sent_at?: string | null
          signature_date: string
          status?: string
          units: number
          units_counted: number
          user_id: string
          validity_start: string
        }
        Update: {
          cert_year?: number
          created_at?: string
          error?: string | null
          id?: string
          pdf_path?: string | null
          period_from?: string
          period_to?: string
          recipient_email?: string | null
          sent_at?: string | null
          signature_date?: string
          status?: string
          units?: number
          units_counted?: number
          user_id?: string
          validity_start?: string
        }
        Relationships: []
      }
      prevention_cycles: {
        Row: {
          closed_at: string
          created_at: string
          id: string
          reason: string | null
          user_id: string
          valid_until: string
          validity_start: string
        }
        ComputedFields: never
        Insert: {
          closed_at?: string
          created_at?: string
          id?: string
          reason?: string | null
          user_id: string
          valid_until: string
          validity_start: string
        }
        Update: {
          closed_at?: string
          created_at?: string
          id?: string
          reason?: string | null
          user_id?: string
          valid_until?: string
          validity_start?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          access_code: string | null
          authors: boolean | null
          avatar_url: string | null
          back_squat_1rm: number | null
          bench_press_1rm: number | null
          clean_1rm: number | null
          clean_and_jerk_1rm: number | null
          created_at: string
          deadlift_1rm: number | null
          display_name: string | null
          email: string | null
          extra_lifts: Json | null
          fairness_info_shown: boolean | null
          fairness_score_reset_at: string | null
          first_name: string | null
          front_squat_1rm: number | null
          id: string
          jerk_1rm: number | null
          last_inactivity_webhook_sent_at: string | null
          last_login_at: string | null
          last_name: string | null
          membership_type: string | null
          nickname: string | null
          notify_email_enabled: boolean | null
          notify_whatsapp_enabled: boolean | null
          phone_country_code: string | null
          phone_number: string | null
          phone_prompt_shown: boolean | null
          preferred_exercises: Json | null
          show_in_leaderboard: boolean
          snatch_1rm: number | null
          status: string | null
          terms_accepted_at: string | null
          updated_at: string
          user_id: string | null
          welcome_dialog_shown: boolean
        }
        ComputedFields: never
        Insert: {
          access_code?: string | null
          authors?: boolean | null
          avatar_url?: string | null
          back_squat_1rm?: number | null
          bench_press_1rm?: number | null
          clean_1rm?: number | null
          clean_and_jerk_1rm?: number | null
          created_at?: string
          deadlift_1rm?: number | null
          display_name?: string | null
          email?: string | null
          extra_lifts?: Json | null
          fairness_info_shown?: boolean | null
          fairness_score_reset_at?: string | null
          first_name?: string | null
          front_squat_1rm?: number | null
          id?: string
          jerk_1rm?: number | null
          last_inactivity_webhook_sent_at?: string | null
          last_login_at?: string | null
          last_name?: string | null
          membership_type?: string | null
          nickname?: string | null
          notify_email_enabled?: boolean | null
          notify_whatsapp_enabled?: boolean | null
          phone_country_code?: string | null
          phone_number?: string | null
          phone_prompt_shown?: boolean | null
          preferred_exercises?: Json | null
          show_in_leaderboard?: boolean
          snatch_1rm?: number | null
          status?: string | null
          terms_accepted_at?: string | null
          updated_at?: string
          user_id?: string | null
          welcome_dialog_shown?: boolean
        }
        Update: {
          access_code?: string | null
          authors?: boolean | null
          avatar_url?: string | null
          back_squat_1rm?: number | null
          bench_press_1rm?: number | null
          clean_1rm?: number | null
          clean_and_jerk_1rm?: number | null
          created_at?: string
          deadlift_1rm?: number | null
          display_name?: string | null
          email?: string | null
          extra_lifts?: Json | null
          fairness_info_shown?: boolean | null
          fairness_score_reset_at?: string | null
          first_name?: string | null
          front_squat_1rm?: number | null
          id?: string
          jerk_1rm?: number | null
          last_inactivity_webhook_sent_at?: string | null
          last_login_at?: string | null
          last_name?: string | null
          membership_type?: string | null
          nickname?: string | null
          notify_email_enabled?: boolean | null
          notify_whatsapp_enabled?: boolean | null
          phone_country_code?: string | null
          phone_number?: string | null
          phone_prompt_shown?: boolean | null
          preferred_exercises?: Json | null
          show_in_leaderboard?: boolean
          snatch_1rm?: number | null
          status?: string | null
          terms_accepted_at?: string | null
          updated_at?: string
          user_id?: string | null
          welcome_dialog_shown?: boolean
        }
        Relationships: []
      }
      registration_audit_log: {
        Row: {
          app_name: string | null
          course_id: string | null
          created_at: string
          db_user: string
          guest_email: string | null
          id: string
          new_row: Json | null
          new_status: string | null
          old_row: Json | null
          old_status: string | null
          operation: string
          table_name: string
          txid: number
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          app_name?: string | null
          course_id?: string | null
          created_at?: string
          db_user?: string
          guest_email?: string | null
          id?: string
          new_row?: Json | null
          new_status?: string | null
          old_row?: Json | null
          old_status?: string | null
          operation: string
          table_name: string
          txid?: number
          user_id?: string | null
        }
        Update: {
          app_name?: string | null
          course_id?: string | null
          created_at?: string
          db_user?: string
          guest_email?: string | null
          id?: string
          new_row?: Json | null
          new_status?: string | null
          old_row?: Json | null
          old_status?: string | null
          operation?: string
          table_name?: string
          txid?: number
          user_id?: string | null
        }
        Relationships: []
      }
      strength_history: {
        Row: {
          achieved_on: string
          created_at: string
          id: string
          lift_name: string
          lift_type: string
          updated_at: string
          user_id: string
          weight_kg: number
        }
        ComputedFields: never
        Insert: {
          achieved_on?: string
          created_at?: string
          id?: string
          lift_name: string
          lift_type?: string
          updated_at?: string
          user_id: string
          weight_kg: number
        }
        Update: {
          achieved_on?: string
          created_at?: string
          id?: string
          lift_name?: string
          lift_type?: string
          updated_at?: string
          user_id?: string
          weight_kg?: number
        }
        Relationships: []
      }
      terms_acceptances: {
        Row: {
          accepted_at: string
          id: string
          source: string
          user_id: string
          version: string
        }
        ComputedFields: never
        Insert: {
          accepted_at?: string
          id?: string
          source?: string
          user_id: string
          version: string
        }
        Update: {
          accepted_at?: string
          id?: string
          source?: string
          user_id?: string
          version?: string
        }
        Relationships: [
          {
            foreignKeyName: "terms_acceptances_version_fkey"
            columns: ["version"]
            isOneToOne: false
            referencedRelation: "current_terms"
            referencedColumns: ["version"]
          },
          {
            foreignKeyName: "terms_acceptances_version_fkey"
            columns: ["version"]
            isOneToOne: false
            referencedRelation: "terms_documents"
            referencedColumns: ["version"]
          },
        ]
      }
      terms_documents: {
        Row: {
          body_md: string
          created_at: string
          id: string
          published_at: string | null
          summary_md: string | null
          title: string
          version: string
        }
        ComputedFields: never
        Insert: {
          body_md: string
          created_at?: string
          id?: string
          published_at?: string | null
          summary_md?: string | null
          title?: string
          version: string
        }
        Update: {
          body_md?: string
          created_at?: string
          id?: string
          published_at?: string | null
          summary_md?: string | null
          title?: string
          version?: string
        }
        Relationships: []
      }
      training_plans: {
        Row: {
          created_at: string
          current_week: number | null
          duration_weeks: number
          goal: string
          id: string
          is_active: boolean | null
          name: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          current_week?: number | null
          duration_weeks: number
          goal: string
          id?: string
          is_active?: boolean | null
          name: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          current_week?: number | null
          duration_weeks?: number
          goal?: string
          id?: string
          is_active?: boolean | null
          name?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      training_sessions: {
        Row: {
          completed_at: string | null
          created_at: string
          date: string
          feedback: string | null
          id: string
          plan_id: string | null
          status: string
          updated_at: string
          user_id: string
          workout_data: Json | null
          workout_type: string | null
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          created_at?: string
          date: string
          feedback?: string | null
          id?: string
          plan_id?: string | null
          status?: string
          updated_at?: string
          user_id: string
          workout_data?: Json | null
          workout_type?: string | null
        }
        Update: {
          completed_at?: string | null
          created_at?: string
          date?: string
          feedback?: string | null
          id?: string
          plan_id?: string | null
          status?: string
          updated_at?: string
          user_id?: string
          workout_data?: Json | null
          workout_type?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "training_sessions_plan_id_fkey"
            columns: ["plan_id"]
            isOneToOne: false
            referencedRelation: "training_plans"
            referencedColumns: ["id"]
          },
        ]
      }
      user_achievements: {
        Row: {
          achieved_at: string
          achievement_type: string
          achievement_value: number
          created_at: string
          id: string
          seen_at: string | null
          shared_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          achieved_at?: string
          achievement_type: string
          achievement_value?: number
          created_at?: string
          id?: string
          seen_at?: string | null
          shared_at?: string | null
          user_id: string
        }
        Update: {
          achieved_at?: string
          achievement_type?: string
          achievement_value?: number
          created_at?: string
          id?: string
          seen_at?: string | null
          shared_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      user_badges: {
        Row: {
          challenge_id: string
          earned_at: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          challenge_id: string
          earned_at?: string
          id?: string
          user_id: string
        }
        Update: {
          challenge_id?: string
          earned_at?: string
          id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_badges_challenge_id_fkey"
            columns: ["challenge_id"]
            isOneToOne: false
            referencedRelation: "monthly_challenges"
            referencedColumns: ["id"]
          },
        ]
      }
      user_challenge_progress: {
        Row: {
          challenge_id: string
          completed_at: string | null
          completed_checkpoints: number
          created_at: string
          id: string
          is_completed: boolean
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          challenge_id: string
          completed_at?: string | null
          completed_checkpoints?: number
          created_at?: string
          id?: string
          is_completed?: boolean
          updated_at?: string
          user_id: string
        }
        Update: {
          challenge_id?: string
          completed_at?: string | null
          completed_checkpoints?: number
          created_at?: string
          id?: string
          is_completed?: boolean
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_challenge_progress_challenge_id_fkey"
            columns: ["challenge_id"]
            isOneToOne: false
            referencedRelation: "monthly_challenges"
            referencedColumns: ["id"]
          },
        ]
      }
      user_read_news: {
        Row: {
          id: string
          news_id: string
          read_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          news_id: string
          read_at?: string
          user_id: string
        }
        Update: {
          id?: string
          news_id?: string
          read_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_read_news_news_id_fkey"
            columns: ["news_id"]
            isOneToOne: false
            referencedRelation: "news"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      waitlist_promotion_events: {
        Row: {
          course_id: string
          created_at: string
          id: string
          notified_at: string | null
          payload: Json | null
          registration_id: string
          user_id: string
          webhook_sent_at: string | null
        }
        ComputedFields: never
        Insert: {
          course_id: string
          created_at?: string
          id?: string
          notified_at?: string | null
          payload?: Json | null
          registration_id: string
          user_id: string
          webhook_sent_at?: string | null
        }
        Update: {
          course_id?: string
          created_at?: string
          id?: string
          notified_at?: string | null
          payload?: Json | null
          registration_id?: string
          user_id?: string
          webhook_sent_at?: string | null
        }
        Relationships: []
      }
      webhook_settings: {
        Row: {
          created_at: string | null
          description: string | null
          id: string
          is_active: boolean | null
          updated_at: string | null
          webhook_type: string
          webhook_url: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          description?: string | null
          id?: string
          is_active?: boolean | null
          updated_at?: string | null
          webhook_type: string
          webhook_url: string
        }
        Update: {
          created_at?: string | null
          description?: string | null
          id?: string
          is_active?: boolean | null
          updated_at?: string | null
          webhook_type?: string
          webhook_url?: string
        }
        Relationships: []
      }
      weekly_course_limits: {
        Row: {
          created_at: string
          id: string
          registrations_count: number
          updated_at: string
          user_id: string
          week_start_date: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          registrations_count?: number
          updated_at?: string
          user_id: string
          week_start_date: string
        }
        Update: {
          created_at?: string
          id?: string
          registrations_count?: number
          updated_at?: string
          user_id?: string
          week_start_date?: string
        }
        Relationships: []
      }
      weekly_streaks: {
        Row: {
          created_at: string
          current_streak: number
          freezes_used_total: number
          id: string
          last_week_completed: string | null
          longest_streak: number
          streak_freezes: number
          streak_started_at: string | null
          updated_at: string
          user_id: string
          weekly_goal: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          current_streak?: number
          freezes_used_total?: number
          id?: string
          last_week_completed?: string | null
          longest_streak?: number
          streak_freezes?: number
          streak_started_at?: string | null
          updated_at?: string
          user_id: string
          weekly_goal?: number
        }
        Update: {
          created_at?: string
          current_streak?: number
          freezes_used_total?: number
          id?: string
          last_week_completed?: string | null
          longest_streak?: number
          streak_freezes?: number
          streak_started_at?: string | null
          updated_at?: string
          user_id?: string
          weekly_goal?: number
        }
        Relationships: []
      }
      wellpass_registrations: {
        Row: {
          created_at: string
          email: string
          first_name: string
          id: string
          last_name: string
          phone_country_code: string | null
          phone_number: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          status: string
          terms_accepted_at: string | null
          user_id: string | null
          wellpass_member_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          first_name: string
          id?: string
          last_name: string
          phone_country_code?: string | null
          phone_number?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          terms_accepted_at?: string | null
          user_id?: string | null
          wellpass_member_id?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          first_name?: string
          id?: string
          last_name?: string
          phone_country_code?: string | null
          phone_number?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          terms_accepted_at?: string | null
          user_id?: string | null
          wellpass_member_id?: string | null
        }
        Relationships: []
      }
    }
    Views: {
      current_terms: {
        Row: {
          accepted_by_me: boolean | null
          body_md: string | null
          published_at: string | null
          summary_md: string | null
          title: string | null
          version: string | null
        }
        ComputedFields: never
        Relationships: []
      }
      leaderboard_yearly: {
        Row: {
          avatar_url: string | null
          bonus_points: number | null
          display_name: string | null
          membership_type: string | null
          months_counted: number | null
          nickname: string | null
          points: number | null
          rank_overall: number | null
          rank_visible: number | null
          show_in_leaderboard: boolean | null
          trainings: number | null
          user_id: string | null
          year: number | null
        }
        ComputedFields: never
        Relationships: []
      }
    }
    Functions: {
      award_challenge_bonus: {
        Args: { challenge_id_param: string; user_id_param: string }
        Returns: undefined
      }
      can_user_register_for_course: {
        Args: { course_id_param: string; user_id_param: string }
        Returns: boolean
      }
      debug_can_user_register_for_course: {
        Args: { course_id_param: string; user_id_param: string }
        Returns: {
          can_register: boolean
          course_date: string
          debug_info: string
          user_credits: number
          user_membership_type: string
          user_role: string
          weekly_count: number
        }[]
      }
      generate_courses_from_template: {
        Args: {
          end_date_param: string
          start_date_param: string
          template_id_param: string
        }
        Returns: {
          course_date: string
          course_id: string
          end_time: string
          start_time: string
        }[]
      }
      get_course_stats: {
        Args: { course_id_param: string }
        Returns: {
          max_participants: number
          registered_count: number
          waitlist_count: number
        }[]
      }
      get_due_prevention_certificates: {
        Args: Record<PropertyKey, never>
        Returns: {
          cert_year: number
          first_name: string
          full_name: string
          last_name: string
          period_from: string
          period_to: string
          signature_date: string
          units: number
          units_counted: number
          user_id: string
          validity_start: string
        }[]
      }
      get_inactive_members: {
        Args: { days_threshold?: number }
        Returns: {
          days_since_activity: number
          display_name: string
          first_name: string
          last_activity: string
          last_name: string
          membership_type: string
          user_id: string
          was_ever_active: boolean
        }[]
      }
      get_monthly_checkins_chart: {
        Args: { months_back?: number }
        Returns: {
          basic_count: number
          month: number
          open_gym_count: number
          premium_count: number
          ten_card_count: number
          total: number
          wellpass_count: number
          year: number
        }[]
      }
      get_user_reliability_score: {
        Args: { p_user_id: string }
        Returns: {
          booking_window_days: number
          cancellations: number
          level: number
          score: number
          total_bookings: number
        }[]
      }
      get_weekly_registrations_count: {
        Args: { check_date?: string; user_id_param: string }
        Returns: number
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_flo_course: { Args: { p_course_id: string }; Returns: boolean }
      match_workouts: {
        Args: {
          match_count?: number
          match_threshold?: number
          query_embedding: string
        }
        Returns: {
          full_text: string
          part_a_description: string
          part_a_type: string
          part_b_description: string
          part_b_score_type: string
          part_c_description: string
          part_c_score_type: string
          similarity: number
          workout_id: string
        }[]
      }
      match_workouts_v2: {
        Args: {
          duration_minutes_param?: number
          focus_area_param?: string
          match_count?: number
          match_threshold?: number
          query_embedding: string
          session_type_param?: string
          user_preferred_exercises?: string[]
          workout_type_param?: string
        }
        Returns: {
          difficulty_level: string
          duration_minutes: number
          focus_area: string
          session_type: string
          similarity: number
          title: string
          workout_id: string
          workout_type: string
        }[]
      }
      register_for_course: {
        Args: { p_course_id: string; p_user_id: string }
        Returns: Json
      }
      run_weekly_streaks_now: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      update_leaderboard_entry: {
        Args: { session_date: string; user_id_param: string }
        Returns: undefined
      }
      update_member_status: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
    }
    Enums: {
      app_role:
        | "admin"
        | "member"
        | "trainer"
        | "open_gym"
        | "basic_member"
        | "premium_member"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: [
        "admin",
        "member",
        "trainer",
        "open_gym",
        "basic_member",
        "premium_member",
      ],
    },
  },
} as const
