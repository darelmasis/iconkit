import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TrashXmarkIconLight as TrashXmarkIconLightClassic, TrashXmarkIconRegular as TrashXmarkIconRegularClassic, TrashXmarkIconSolid as TrashXmarkIconSolidClassic, TrashXmarkIconThin as TrashXmarkIconThinClassic } from "../static/classic/t.js";
import { TrashXmarkIconDefault as TrashXmarkIconDefaultDuotone, TrashXmarkIconLight as TrashXmarkIconLightDuotone, TrashXmarkIconRegular as TrashXmarkIconRegularDuotone, TrashXmarkIconThin as TrashXmarkIconThinDuotone } from "../static/duotone/t.js";
import { TrashXmarkIconLight as TrashXmarkIconLightSharp, TrashXmarkIconRegular as TrashXmarkIconRegularSharp, TrashXmarkIconSolid as TrashXmarkIconSolidSharp, TrashXmarkIconThin as TrashXmarkIconThinSharp } from "../static/sharp/t.js";
import { TrashXmarkIconLight as TrashXmarkIconLightSharpDuotone, TrashXmarkIconRegular as TrashXmarkIconRegularSharpDuotone, TrashXmarkIconSolid as TrashXmarkIconSolidSharpDuotone, TrashXmarkIconThin as TrashXmarkIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TrashXmarkIconLightClassic,
    "regular": TrashXmarkIconRegularClassic,
    "solid": TrashXmarkIconSolidClassic,
    "thin": TrashXmarkIconThinClassic,
  },
  "duotone": {
    "default": TrashXmarkIconDefaultDuotone,
    "light": TrashXmarkIconLightDuotone,
    "regular": TrashXmarkIconRegularDuotone,
    "thin": TrashXmarkIconThinDuotone,
  },
  "sharp": {
    "light": TrashXmarkIconLightSharp,
    "regular": TrashXmarkIconRegularSharp,
    "solid": TrashXmarkIconSolidSharp,
    "thin": TrashXmarkIconThinSharp,
  },
  "sharp-duotone": {
    "light": TrashXmarkIconLightSharpDuotone,
    "regular": TrashXmarkIconRegularSharpDuotone,
    "solid": TrashXmarkIconSolidSharpDuotone,
    "thin": TrashXmarkIconThinSharpDuotone,
  },
};

export const TrashXmarkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
