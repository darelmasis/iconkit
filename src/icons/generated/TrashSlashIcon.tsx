import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TrashSlashIconLight as TrashSlashIconLightClassic, TrashSlashIconRegular as TrashSlashIconRegularClassic, TrashSlashIconSolid as TrashSlashIconSolidClassic, TrashSlashIconThin as TrashSlashIconThinClassic } from "../static/classic/t.js";
import { TrashSlashIconDefault as TrashSlashIconDefaultDuotone, TrashSlashIconLight as TrashSlashIconLightDuotone, TrashSlashIconRegular as TrashSlashIconRegularDuotone, TrashSlashIconThin as TrashSlashIconThinDuotone } from "../static/duotone/t.js";
import { TrashSlashIconLight as TrashSlashIconLightSharp, TrashSlashIconRegular as TrashSlashIconRegularSharp, TrashSlashIconSolid as TrashSlashIconSolidSharp, TrashSlashIconThin as TrashSlashIconThinSharp } from "../static/sharp/t.js";
import { TrashSlashIconLight as TrashSlashIconLightSharpDuotone, TrashSlashIconRegular as TrashSlashIconRegularSharpDuotone, TrashSlashIconSolid as TrashSlashIconSolidSharpDuotone, TrashSlashIconThin as TrashSlashIconThinSharpDuotone } from "../static/sharp-duotone/t.js";
import { TrashSlashIconDuoSemibold as TrashSlashIconDuoSemiboldUtility, TrashSlashIconFillSemibold as TrashSlashIconFillSemiboldUtility, TrashSlashIconSemibold as TrashSlashIconSemiboldUtility } from "../static/utility/t.js";
import { TrashSlashIconSemibold as TrashSlashIconSemiboldWhiteboard } from "../static/whiteboard/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TrashSlashIconLightClassic,
    "regular": TrashSlashIconRegularClassic,
    "solid": TrashSlashIconSolidClassic,
    "thin": TrashSlashIconThinClassic,
  },
  "duotone": {
    "default": TrashSlashIconDefaultDuotone,
    "light": TrashSlashIconLightDuotone,
    "regular": TrashSlashIconRegularDuotone,
    "thin": TrashSlashIconThinDuotone,
  },
  "sharp": {
    "light": TrashSlashIconLightSharp,
    "regular": TrashSlashIconRegularSharp,
    "solid": TrashSlashIconSolidSharp,
    "thin": TrashSlashIconThinSharp,
  },
  "sharp-duotone": {
    "light": TrashSlashIconLightSharpDuotone,
    "regular": TrashSlashIconRegularSharpDuotone,
    "solid": TrashSlashIconSolidSharpDuotone,
    "thin": TrashSlashIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": TrashSlashIconDuoSemiboldUtility,
    "fill-semibold": TrashSlashIconFillSemiboldUtility,
    "semibold": TrashSlashIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": TrashSlashIconSemiboldWhiteboard,
  },
};

export const TrashSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
