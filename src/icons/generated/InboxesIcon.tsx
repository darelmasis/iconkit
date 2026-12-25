import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { InboxesIconLight as InboxesIconLightClassic, InboxesIconRegular as InboxesIconRegularClassic, InboxesIconSolid as InboxesIconSolidClassic, InboxesIconThin as InboxesIconThinClassic } from "../static/classic/i.js";
import { InboxesIconDefault as InboxesIconDefaultDuotone, InboxesIconLight as InboxesIconLightDuotone, InboxesIconRegular as InboxesIconRegularDuotone, InboxesIconThin as InboxesIconThinDuotone } from "../static/duotone/i.js";
import { InboxesIconLight as InboxesIconLightSharp, InboxesIconRegular as InboxesIconRegularSharp, InboxesIconSolid as InboxesIconSolidSharp, InboxesIconThin as InboxesIconThinSharp } from "../static/sharp/i.js";
import { InboxesIconLight as InboxesIconLightSharpDuotone, InboxesIconRegular as InboxesIconRegularSharpDuotone, InboxesIconSolid as InboxesIconSolidSharpDuotone, InboxesIconThin as InboxesIconThinSharpDuotone } from "../static/sharp-duotone/i.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": InboxesIconLightClassic,
    "regular": InboxesIconRegularClassic,
    "solid": InboxesIconSolidClassic,
    "thin": InboxesIconThinClassic,
  },
  "duotone": {
    "default": InboxesIconDefaultDuotone,
    "light": InboxesIconLightDuotone,
    "regular": InboxesIconRegularDuotone,
    "thin": InboxesIconThinDuotone,
  },
  "sharp": {
    "light": InboxesIconLightSharp,
    "regular": InboxesIconRegularSharp,
    "solid": InboxesIconSolidSharp,
    "thin": InboxesIconThinSharp,
  },
  "sharp-duotone": {
    "light": InboxesIconLightSharpDuotone,
    "regular": InboxesIconRegularSharpDuotone,
    "solid": InboxesIconSolidSharpDuotone,
    "thin": InboxesIconThinSharpDuotone,
  },
};

export const InboxesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
