import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HandHoldingSeedlingIconLight as HandHoldingSeedlingIconLightClassic, HandHoldingSeedlingIconRegular as HandHoldingSeedlingIconRegularClassic, HandHoldingSeedlingIconSolid as HandHoldingSeedlingIconSolidClassic, HandHoldingSeedlingIconThin as HandHoldingSeedlingIconThinClassic } from "../static/classic/h.js";
import { HandHoldingSeedlingIconDefault as HandHoldingSeedlingIconDefaultDuotone, HandHoldingSeedlingIconLight as HandHoldingSeedlingIconLightDuotone, HandHoldingSeedlingIconRegular as HandHoldingSeedlingIconRegularDuotone, HandHoldingSeedlingIconThin as HandHoldingSeedlingIconThinDuotone } from "../static/duotone/h.js";
import { HandHoldingSeedlingIconLight as HandHoldingSeedlingIconLightSharp, HandHoldingSeedlingIconRegular as HandHoldingSeedlingIconRegularSharp, HandHoldingSeedlingIconSolid as HandHoldingSeedlingIconSolidSharp, HandHoldingSeedlingIconThin as HandHoldingSeedlingIconThinSharp } from "../static/sharp/h.js";
import { HandHoldingSeedlingIconLight as HandHoldingSeedlingIconLightSharpDuotone, HandHoldingSeedlingIconRegular as HandHoldingSeedlingIconRegularSharpDuotone, HandHoldingSeedlingIconSolid as HandHoldingSeedlingIconSolidSharpDuotone, HandHoldingSeedlingIconThin as HandHoldingSeedlingIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HandHoldingSeedlingIconLightClassic,
    "regular": HandHoldingSeedlingIconRegularClassic,
    "solid": HandHoldingSeedlingIconSolidClassic,
    "thin": HandHoldingSeedlingIconThinClassic,
  },
  "duotone": {
    "default": HandHoldingSeedlingIconDefaultDuotone,
    "light": HandHoldingSeedlingIconLightDuotone,
    "regular": HandHoldingSeedlingIconRegularDuotone,
    "thin": HandHoldingSeedlingIconThinDuotone,
  },
  "sharp": {
    "light": HandHoldingSeedlingIconLightSharp,
    "regular": HandHoldingSeedlingIconRegularSharp,
    "solid": HandHoldingSeedlingIconSolidSharp,
    "thin": HandHoldingSeedlingIconThinSharp,
  },
  "sharp-duotone": {
    "light": HandHoldingSeedlingIconLightSharpDuotone,
    "regular": HandHoldingSeedlingIconRegularSharpDuotone,
    "solid": HandHoldingSeedlingIconSolidSharpDuotone,
    "thin": HandHoldingSeedlingIconThinSharpDuotone,
  },
};

export const HandHoldingSeedlingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
