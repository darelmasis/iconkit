import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DoorClosedIconLight as DoorClosedIconLightClassic, DoorClosedIconRegular as DoorClosedIconRegularClassic, DoorClosedIconSolid as DoorClosedIconSolidClassic, DoorClosedIconThin as DoorClosedIconThinClassic } from "../static/classic/d.js";
import { DoorClosedIconDefault as DoorClosedIconDefaultDuotone, DoorClosedIconLight as DoorClosedIconLightDuotone, DoorClosedIconRegular as DoorClosedIconRegularDuotone, DoorClosedIconThin as DoorClosedIconThinDuotone } from "../static/duotone/d.js";
import { DoorClosedIconDuoRegular as DoorClosedIconDuoRegularJelly, DoorClosedIconFillRegular as DoorClosedIconFillRegularJelly, DoorClosedIconRegular as DoorClosedIconRegularJelly } from "../static/jelly/d.js";
import { DoorClosedIconRegular as DoorClosedIconRegularPixel } from "../static/pixel/d.js";
import { DoorClosedIconLight as DoorClosedIconLightSharp, DoorClosedIconRegular as DoorClosedIconRegularSharp, DoorClosedIconSolid as DoorClosedIconSolidSharp, DoorClosedIconThin as DoorClosedIconThinSharp } from "../static/sharp/d.js";
import { DoorClosedIconLight as DoorClosedIconLightSharpDuotone, DoorClosedIconRegular as DoorClosedIconRegularSharpDuotone, DoorClosedIconSolid as DoorClosedIconSolidSharpDuotone, DoorClosedIconThin as DoorClosedIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DoorClosedIconLightClassic,
    "regular": DoorClosedIconRegularClassic,
    "solid": DoorClosedIconSolidClassic,
    "thin": DoorClosedIconThinClassic,
  },
  "duotone": {
    "default": DoorClosedIconDefaultDuotone,
    "light": DoorClosedIconLightDuotone,
    "regular": DoorClosedIconRegularDuotone,
    "thin": DoorClosedIconThinDuotone,
  },
  "jelly": {
    "duo-regular": DoorClosedIconDuoRegularJelly,
    "fill-regular": DoorClosedIconFillRegularJelly,
    "regular": DoorClosedIconRegularJelly,
  },
  "pixel": {
    "regular": DoorClosedIconRegularPixel,
  },
  "sharp": {
    "light": DoorClosedIconLightSharp,
    "regular": DoorClosedIconRegularSharp,
    "solid": DoorClosedIconSolidSharp,
    "thin": DoorClosedIconThinSharp,
  },
  "sharp-duotone": {
    "light": DoorClosedIconLightSharpDuotone,
    "regular": DoorClosedIconRegularSharpDuotone,
    "solid": DoorClosedIconSolidSharpDuotone,
    "thin": DoorClosedIconThinSharpDuotone,
  },
};

export const DoorClosedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
