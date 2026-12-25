import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { InboxFullIconLight as InboxFullIconLightClassic, InboxFullIconRegular as InboxFullIconRegularClassic, InboxFullIconSolid as InboxFullIconSolidClassic, InboxFullIconThin as InboxFullIconThinClassic } from "../static/classic/i.js";
import { InboxFullIconDefault as InboxFullIconDefaultDuotone, InboxFullIconLight as InboxFullIconLightDuotone, InboxFullIconRegular as InboxFullIconRegularDuotone, InboxFullIconThin as InboxFullIconThinDuotone } from "../static/duotone/i.js";
import { InboxFullIconLight as InboxFullIconLightSharp, InboxFullIconRegular as InboxFullIconRegularSharp, InboxFullIconSolid as InboxFullIconSolidSharp, InboxFullIconThin as InboxFullIconThinSharp } from "../static/sharp/i.js";
import { InboxFullIconLight as InboxFullIconLightSharpDuotone, InboxFullIconRegular as InboxFullIconRegularSharpDuotone, InboxFullIconSolid as InboxFullIconSolidSharpDuotone, InboxFullIconThin as InboxFullIconThinSharpDuotone } from "../static/sharp-duotone/i.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": InboxFullIconLightClassic,
    "regular": InboxFullIconRegularClassic,
    "solid": InboxFullIconSolidClassic,
    "thin": InboxFullIconThinClassic,
  },
  "duotone": {
    "default": InboxFullIconDefaultDuotone,
    "light": InboxFullIconLightDuotone,
    "regular": InboxFullIconRegularDuotone,
    "thin": InboxFullIconThinDuotone,
  },
  "sharp": {
    "light": InboxFullIconLightSharp,
    "regular": InboxFullIconRegularSharp,
    "solid": InboxFullIconSolidSharp,
    "thin": InboxFullIconThinSharp,
  },
  "sharp-duotone": {
    "light": InboxFullIconLightSharpDuotone,
    "regular": InboxFullIconRegularSharpDuotone,
    "solid": InboxFullIconSolidSharpDuotone,
    "thin": InboxFullIconThinSharpDuotone,
  },
};

export const InboxFullIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
