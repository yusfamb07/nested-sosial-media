"use client";

import { useState } from "react";
import { Plus, X, Upload, Image as ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function AddRecordDialog() {
  const [open, setOpen] = useState(false);
  const [photos, setPhotos] = useState<File[]>([]);
  const [formData, setFormData] = useState({
    fullName: "",
    nik: "",
    phone: "",
    birthPlace: "",
    birthDate: "",
    platform: "",
    username: "",
    affiliation: "",
    notes: "",
  });

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files);
      setPhotos((prev) => [...prev, ...newFiles].slice(0, 4));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form data:", formData);
    console.log("Photos:", photos);
    // Handle form submission
    setOpen(false);
    // Reset form
    setFormData({
      fullName: "",
      nik: "",
      phone: "",
      birthPlace: "",
      birthDate: "",
      platform: "",
      username: "",
      affiliation: "",
      notes: "",
    });
    setPhotos([]);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="bg-blue-600 hover:bg-blue-700 text-white">
          <Plus className="h-4 w-4 mr-2" />
          Add New Record
        </Button>
      </DialogTrigger>
      <DialogContent className="bg-card border-border text-card-foreground max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold">
            Add New Record
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Photo Upload */}
            <div className="md:col-span-1">
              <Label className="text-sm font-medium text-foreground">
                Profile Photos (max 4)
              </Label>
              <div className="mt-2 border-2 border-dashed border-border rounded-lg p-6 text-center bg-muted/30 hover:bg-muted/50 transition-colors">
                <ImageIcon className="mx-auto h-12 w-12 text-muted-foreground" />
                <label htmlFor="photo-upload" className="cursor-pointer">
                  <div className="mt-4 inline-flex items-center px-4 py-2 bg-primary/10 hover:bg-primary/20 text-primary rounded-lg text-sm font-medium transition-colors">
                    <Upload className="h-4 w-4 mr-2" />
                    Choose Files
                  </div>
                  <input
                    id="photo-upload"
                    type="file"
                    accept="image/png,image/jpeg,image/gif"
                    multiple
                    onChange={handlePhotoChange}
                    className="hidden"
                  />
                </label>
                <p className="text-xs text-muted-foreground mt-2">
                  PNG, JPG, GIF up to 10MB, multiple allowed
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  {photos.length}/4 uploaded
                </p>
              </div>
            </div>

            {/* Full Name */}
            <div>
              <Label
                htmlFor="fullName"
                className="text-sm font-medium text-foreground"
              >
                Full Name
              </Label>
              <Input
                id="fullName"
                value={formData.fullName}
                onChange={(e) =>
                  setFormData({ ...formData, fullName: e.target.value })
                }
                className="mt-2 bg-background border-input text-foreground placeholder:text-muted-foreground"
                placeholder="Enter full name"
              />
            </div>

            {/* NIK */}
            <div>
              <Label
                htmlFor="nik"
                className="text-sm font-medium text-foreground"
              >
                NIK
              </Label>
              <Input
                id="nik"
                value={formData.nik}
                onChange={(e) =>
                  setFormData({ ...formData, nik: e.target.value })
                }
                className="mt-2 bg-background border-input text-foreground placeholder:text-muted-foreground"
                placeholder="Enter NIK"
              />
            </div>

            {/* Phone */}
            <div>
              <Label
                htmlFor="phone"
                className="text-sm font-medium text-foreground"
              >
                Phone
              </Label>
              <Input
                id="phone"
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
                className="mt-2 bg-background border-input text-foreground placeholder:text-muted-foreground"
                placeholder="Enter Phone"
              />
            </div>

            {/* Birth Place */}
            <div>
              <Label
                htmlFor="birthPlace"
                className="text-sm font-medium text-foreground"
              >
                Birth Place
              </Label>
              <Input
                id="birthPlace"
                value={formData.birthPlace}
                onChange={(e) =>
                  setFormData({ ...formData, birthPlace: e.target.value })
                }
                className="mt-2 bg-background border-input text-foreground placeholder:text-muted-foreground"
                placeholder="Enter birth place"
              />
            </div>

            {/* Birth Date */}
            <div>
              <Label
                htmlFor="birthDate"
                className="text-sm font-medium text-foreground"
              >
                Birth Date
              </Label>
              <Input
                id="birthDate"
                type="date"
                value={formData.birthDate}
                onChange={(e) =>
                  setFormData({ ...formData, birthDate: e.target.value })
                }
                className="mt-2 bg-background border-input text-foreground placeholder:text-muted-foreground"
                placeholder="dd-mm-yyyy"
              />
            </div>

            {/* Platform */}
            <div>
              <Label
                htmlFor="platform"
                className="text-sm font-medium text-foreground"
              >
                Platform
              </Label>
              <Select
                value={formData.platform}
                onValueChange={(value) =>
                  setFormData({ ...formData, platform: value })
                }
              >
                <SelectTrigger className="mt-2 bg-background border-input text-foreground">
                  <SelectValue placeholder="Select platform" />
                </SelectTrigger>
                <SelectContent className="bg-popover border-border text-popover-foreground">
                  <SelectItem value="Twitter">Twitter</SelectItem>
                  <SelectItem value="Facebook">Facebook</SelectItem>
                  <SelectItem value="Instagram">Instagram</SelectItem>
                  <SelectItem value="TikTok">TikTok</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Username */}
            <div>
              <Label
                htmlFor="username"
                className="text-sm font-medium text-foreground"
              >
                Username
              </Label>
              <Input
                id="username"
                value={formData.username}
                onChange={(e) =>
                  setFormData({ ...formData, username: e.target.value })
                }
                className="mt-2 bg-background border-input text-foreground placeholder:text-muted-foreground"
                placeholder="Enter username"
              />
            </div>
          </div>

          {/* Affiliation */}
          <div>
            <Label
              htmlFor="affiliation"
              className="text-sm font-medium text-foreground"
            >
              Affiliation
            </Label>
            <Select
              value={formData.affiliation}
              onValueChange={(value) =>
                setFormData({ ...formData, affiliation: value })
              }
            >
              <SelectTrigger className="mt-2 bg-background border-input text-foreground">
                <SelectValue placeholder="Select affiliation" />
              </SelectTrigger>
              <SelectContent className="bg-popover border-border text-popover-foreground">
                <SelectItem value="Government">Government</SelectItem>
                <SelectItem value="Political Party">Political Party</SelectItem>
                <SelectItem value="Media">Media</SelectItem>
                <SelectItem value="Other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Notes */}
          <div>
            <Label
              htmlFor="notes"
              className="text-sm font-medium text-foreground"
            >
              Notes
            </Label>
            <Textarea
              id="notes"
              value={formData.notes}
              onChange={(e) =>
                setFormData({ ...formData, notes: e.target.value })
              }
              className="mt-2 bg-background border-input text-foreground placeholder:text-muted-foreground min-h-[100px]"
              placeholder="Enter notes (one per line)"
            />
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              Add Record
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
