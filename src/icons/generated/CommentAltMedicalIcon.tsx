import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CommentAltMedicalIconLight as CommentAltMedicalIconLightClassic, CommentAltMedicalIconRegular as CommentAltMedicalIconRegularClassic, CommentAltMedicalIconSolid as CommentAltMedicalIconSolidClassic, CommentAltMedicalIconThin as CommentAltMedicalIconThinClassic } from "../static/classic/c.js";
import { CommentAltMedicalIconDefault as CommentAltMedicalIconDefaultDuotone, CommentAltMedicalIconLight as CommentAltMedicalIconLightDuotone, CommentAltMedicalIconRegular as CommentAltMedicalIconRegularDuotone, CommentAltMedicalIconThin as CommentAltMedicalIconThinDuotone } from "../static/duotone/c.js";
import { CommentAltMedicalIconLight as CommentAltMedicalIconLightSharp, CommentAltMedicalIconRegular as CommentAltMedicalIconRegularSharp, CommentAltMedicalIconSolid as CommentAltMedicalIconSolidSharp, CommentAltMedicalIconThin as CommentAltMedicalIconThinSharp } from "../static/sharp/c.js";
import { CommentAltMedicalIconLight as CommentAltMedicalIconLightSharpDuotone, CommentAltMedicalIconRegular as CommentAltMedicalIconRegularSharpDuotone, CommentAltMedicalIconSolid as CommentAltMedicalIconSolidSharpDuotone, CommentAltMedicalIconThin as CommentAltMedicalIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CommentAltMedicalIconLightClassic,
    "regular": CommentAltMedicalIconRegularClassic,
    "solid": CommentAltMedicalIconSolidClassic,
    "thin": CommentAltMedicalIconThinClassic,
  },
  "duotone": {
    "default": CommentAltMedicalIconDefaultDuotone,
    "light": CommentAltMedicalIconLightDuotone,
    "regular": CommentAltMedicalIconRegularDuotone,
    "thin": CommentAltMedicalIconThinDuotone,
  },
  "sharp": {
    "light": CommentAltMedicalIconLightSharp,
    "regular": CommentAltMedicalIconRegularSharp,
    "solid": CommentAltMedicalIconSolidSharp,
    "thin": CommentAltMedicalIconThinSharp,
  },
  "sharp-duotone": {
    "light": CommentAltMedicalIconLightSharpDuotone,
    "regular": CommentAltMedicalIconRegularSharpDuotone,
    "solid": CommentAltMedicalIconSolidSharpDuotone,
    "thin": CommentAltMedicalIconThinSharpDuotone,
  },
};

export const CommentAltMedicalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
  ({ iconStyle = "classic", variant, ...props }, ref) => {
    const requestedStyle = Object.prototype.hasOwnProperty.call(sources, iconStyle)
      ? sources[iconStyle]
      : undefined;
    const selectedStyle = requestedStyle ?? sources["classic"];
    if (!selectedStyle) return null;
    const Icon = variant && Object.prototype.hasOwnProperty.call(selectedStyle, variant)
      ? selectedStyle[variant]
      : selectedStyle.regular
        ?? selectedStyle.default
        ?? Object.values(selectedStyle)[0];
    return Icon ? <Icon {...props} ref={ref} /> : null;
  },
);
