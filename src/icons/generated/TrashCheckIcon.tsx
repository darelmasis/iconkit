import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TrashCheckIconLight as TrashCheckIconLightClassic, TrashCheckIconRegular as TrashCheckIconRegularClassic, TrashCheckIconSolid as TrashCheckIconSolidClassic, TrashCheckIconThin as TrashCheckIconThinClassic } from "../static/classic/t.js";
import { TrashCheckIconDefault as TrashCheckIconDefaultDuotone, TrashCheckIconLight as TrashCheckIconLightDuotone, TrashCheckIconRegular as TrashCheckIconRegularDuotone, TrashCheckIconThin as TrashCheckIconThinDuotone } from "../static/duotone/t.js";
import { TrashCheckIconLight as TrashCheckIconLightSharp, TrashCheckIconRegular as TrashCheckIconRegularSharp, TrashCheckIconSolid as TrashCheckIconSolidSharp, TrashCheckIconThin as TrashCheckIconThinSharp } from "../static/sharp/t.js";
import { TrashCheckIconLight as TrashCheckIconLightSharpDuotone, TrashCheckIconRegular as TrashCheckIconRegularSharpDuotone, TrashCheckIconSolid as TrashCheckIconSolidSharpDuotone, TrashCheckIconThin as TrashCheckIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TrashCheckIconLightClassic,
    "regular": TrashCheckIconRegularClassic,
    "solid": TrashCheckIconSolidClassic,
    "thin": TrashCheckIconThinClassic,
  },
  "duotone": {
    "default": TrashCheckIconDefaultDuotone,
    "light": TrashCheckIconLightDuotone,
    "regular": TrashCheckIconRegularDuotone,
    "thin": TrashCheckIconThinDuotone,
  },
  "sharp": {
    "light": TrashCheckIconLightSharp,
    "regular": TrashCheckIconRegularSharp,
    "solid": TrashCheckIconSolidSharp,
    "thin": TrashCheckIconThinSharp,
  },
  "sharp-duotone": {
    "light": TrashCheckIconLightSharpDuotone,
    "regular": TrashCheckIconRegularSharpDuotone,
    "solid": TrashCheckIconSolidSharpDuotone,
    "thin": TrashCheckIconThinSharpDuotone,
  },
};

export const TrashCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
