import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TrashCanCheckIconLight as TrashCanCheckIconLightClassic, TrashCanCheckIconRegular as TrashCanCheckIconRegularClassic, TrashCanCheckIconSolid as TrashCanCheckIconSolidClassic, TrashCanCheckIconThin as TrashCanCheckIconThinClassic } from "../static/classic/t.js";
import { TrashCanCheckIconDefault as TrashCanCheckIconDefaultDuotone, TrashCanCheckIconLight as TrashCanCheckIconLightDuotone, TrashCanCheckIconRegular as TrashCanCheckIconRegularDuotone, TrashCanCheckIconThin as TrashCanCheckIconThinDuotone } from "../static/duotone/t.js";
import { TrashCanCheckIconLight as TrashCanCheckIconLightSharp, TrashCanCheckIconRegular as TrashCanCheckIconRegularSharp, TrashCanCheckIconSolid as TrashCanCheckIconSolidSharp, TrashCanCheckIconThin as TrashCanCheckIconThinSharp } from "../static/sharp/t.js";
import { TrashCanCheckIconLight as TrashCanCheckIconLightSharpDuotone, TrashCanCheckIconRegular as TrashCanCheckIconRegularSharpDuotone, TrashCanCheckIconSolid as TrashCanCheckIconSolidSharpDuotone, TrashCanCheckIconThin as TrashCanCheckIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TrashCanCheckIconLightClassic,
    "regular": TrashCanCheckIconRegularClassic,
    "solid": TrashCanCheckIconSolidClassic,
    "thin": TrashCanCheckIconThinClassic,
  },
  "duotone": {
    "default": TrashCanCheckIconDefaultDuotone,
    "light": TrashCanCheckIconLightDuotone,
    "regular": TrashCanCheckIconRegularDuotone,
    "thin": TrashCanCheckIconThinDuotone,
  },
  "sharp": {
    "light": TrashCanCheckIconLightSharp,
    "regular": TrashCanCheckIconRegularSharp,
    "solid": TrashCanCheckIconSolidSharp,
    "thin": TrashCanCheckIconThinSharp,
  },
  "sharp-duotone": {
    "light": TrashCanCheckIconLightSharpDuotone,
    "regular": TrashCanCheckIconRegularSharpDuotone,
    "solid": TrashCanCheckIconSolidSharpDuotone,
    "thin": TrashCanCheckIconThinSharpDuotone,
  },
};

export const TrashCanCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
