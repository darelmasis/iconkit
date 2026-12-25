import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CommentMedicalIconLight as CommentMedicalIconLightClassic, CommentMedicalIconRegular as CommentMedicalIconRegularClassic, CommentMedicalIconSolid as CommentMedicalIconSolidClassic, CommentMedicalIconThin as CommentMedicalIconThinClassic } from "../static/classic/c.js";
import { CommentMedicalIconDefault as CommentMedicalIconDefaultDuotone, CommentMedicalIconLight as CommentMedicalIconLightDuotone, CommentMedicalIconRegular as CommentMedicalIconRegularDuotone, CommentMedicalIconThin as CommentMedicalIconThinDuotone } from "../static/duotone/c.js";
import { CommentMedicalIconLight as CommentMedicalIconLightSharp, CommentMedicalIconRegular as CommentMedicalIconRegularSharp, CommentMedicalIconSolid as CommentMedicalIconSolidSharp, CommentMedicalIconThin as CommentMedicalIconThinSharp } from "../static/sharp/c.js";
import { CommentMedicalIconLight as CommentMedicalIconLightSharpDuotone, CommentMedicalIconRegular as CommentMedicalIconRegularSharpDuotone, CommentMedicalIconSolid as CommentMedicalIconSolidSharpDuotone, CommentMedicalIconThin as CommentMedicalIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CommentMedicalIconLightClassic,
    "regular": CommentMedicalIconRegularClassic,
    "solid": CommentMedicalIconSolidClassic,
    "thin": CommentMedicalIconThinClassic,
  },
  "duotone": {
    "default": CommentMedicalIconDefaultDuotone,
    "light": CommentMedicalIconLightDuotone,
    "regular": CommentMedicalIconRegularDuotone,
    "thin": CommentMedicalIconThinDuotone,
  },
  "sharp": {
    "light": CommentMedicalIconLightSharp,
    "regular": CommentMedicalIconRegularSharp,
    "solid": CommentMedicalIconSolidSharp,
    "thin": CommentMedicalIconThinSharp,
  },
  "sharp-duotone": {
    "light": CommentMedicalIconLightSharpDuotone,
    "regular": CommentMedicalIconRegularSharpDuotone,
    "solid": CommentMedicalIconSolidSharpDuotone,
    "thin": CommentMedicalIconThinSharpDuotone,
  },
};

export const CommentMedicalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
