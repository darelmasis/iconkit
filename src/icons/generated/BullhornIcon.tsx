import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BullhornIconLight as BullhornIconLightClassic, BullhornIconRegular as BullhornIconRegularClassic, BullhornIconSolid as BullhornIconSolidClassic, BullhornIconThin as BullhornIconThinClassic } from "../static/classic/b.js";
import { BullhornIconDefault as BullhornIconDefaultDuotone, BullhornIconLight as BullhornIconLightDuotone, BullhornIconRegular as BullhornIconRegularDuotone, BullhornIconThin as BullhornIconThinDuotone } from "../static/duotone/b.js";
import { BullhornIconLight as BullhornIconLightSharp, BullhornIconRegular as BullhornIconRegularSharp, BullhornIconSolid as BullhornIconSolidSharp, BullhornIconThin as BullhornIconThinSharp } from "../static/sharp/b.js";
import { BullhornIconLight as BullhornIconLightSharpDuotone, BullhornIconRegular as BullhornIconRegularSharpDuotone, BullhornIconSolid as BullhornIconSolidSharpDuotone, BullhornIconThin as BullhornIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BullhornIconLightClassic,
    "regular": BullhornIconRegularClassic,
    "solid": BullhornIconSolidClassic,
    "thin": BullhornIconThinClassic,
  },
  "duotone": {
    "default": BullhornIconDefaultDuotone,
    "light": BullhornIconLightDuotone,
    "regular": BullhornIconRegularDuotone,
    "thin": BullhornIconThinDuotone,
  },
  "sharp": {
    "light": BullhornIconLightSharp,
    "regular": BullhornIconRegularSharp,
    "solid": BullhornIconSolidSharp,
    "thin": BullhornIconThinSharp,
  },
  "sharp-duotone": {
    "light": BullhornIconLightSharpDuotone,
    "regular": BullhornIconRegularSharpDuotone,
    "solid": BullhornIconSolidSharpDuotone,
    "thin": BullhornIconThinSharpDuotone,
  },
};

export const BullhornIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
